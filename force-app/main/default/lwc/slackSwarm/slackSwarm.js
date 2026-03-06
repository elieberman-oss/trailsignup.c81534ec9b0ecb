import { LightningElement, api, track, wire } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';
import CASE_NUMBER_FIELD from '@salesforce/schema/Case.CaseNumber';

// Default avatar colors - use more vibrant, distinct colors
const DEFAULT_COLORS = {
    'Jennifer Hynes': '#e3008c', // Hot pink
    'Brendan Sheridan': '#7cbb00', // Bright green
    'Service Cloud for Slack': '#0078d7', // Bright blue
    'default': '#706e6b'
};

export default class SlackSwarm extends LightningElement {
    // Public API properties that can be set by the component user
    @api recordId;
    @api autoplayInterval; // Time in seconds between messages
    @api maxMessages; // Maximum number of messages allowed
    @api useAutoplay = false; // Whether to use timer or manual navigation

    // Wire CaseNumber from recordId
    @wire(getRecord, { recordId: '$recordId', fields: [CASE_NUMBER_FIELD] })
    caseRecord;

    // Get case number from wire
    get caseNumber() {
        return this.caseRecord.data 
            ? getFieldValue(this.caseRecord.data, CASE_NUMBER_FIELD) 
            : '00001428'; // Default case number as fallback
    }

    // Private tracked properties
    @track messages = []; // Messages to display
    @track currentIndex = 0; // Current displayed message count
    @track isPlaying = false; // Whether messages are auto-playing
    @track showConfigPanel = false; // Whether to show the configuration panel
    @track configuredMessages = []; // User-configured messages
    @track currentEditIndex = -1; // Index of message being edited (-1 for new message)
    @track showSettingsMenu = false; // Whether to show the settings dropdown
    @track currentMessageConfig = {
        speaker: '',
        content: '',
        isApp: false,
        avatarColor: '#0070d2' // Default color
    };
    
    _intervalId;
    
    // Default values for API properties that are only used internally if not provided
    _defaultAutoplayInterval = 3;
    _defaultMaxMessages = 10;
    
    // Getters for property values with defaults
    get effectiveAutoplayInterval() {
        return this.autoplayInterval || this._defaultAutoplayInterval;
    }
    
    get effectiveMaxMessages() {
        return this.maxMessages || this._defaultMaxMessages;
    }

    // Storage key for configurations - unique per record
    get storageKey() {
        return `slackSwarm_config_${this.recordId || 'default'}`;
    }

    // Options for the swarm selector dropdown
    get swarmOptions() {
        return [
            { 
                label: 'Swarm For Case #' + this.caseNumber, 
                value: this.caseNumber
            }
        ];
    }

    // Lifecycle hooks
    connectedCallback() {
        // Load saved configurations if available
        this.loadSavedConfiguration();
        
        // Initialize with default settings if needed
        this.loadMessages();
    }

    disconnectedCallback() {
        this.stopAutoPlay();
    }

    // Load configured messages
    loadMessages() {
        // Initialize with sample data if no configured messages exist
        if (this.configuredMessages.length === 0) {
            this.configuredMessages = this.getSampleMessages();
        }
        
        // Process configured messages to add computed properties
        this.processConfiguredMessages();

        // Reset and prepare to display messages
        this.messages = [];
        this.currentIndex = 0;

        // Start autoplay if enabled
        if (this.useAutoplay && !this.showConfigPanel) {
            this.startAutoPlay();
        } else if (!this.showConfigPanel) {
            // Show first message if not using autoplay
            this.showNextMessage();
        }
    }
    
    // Process messages to add computed properties for display
    processConfiguredMessages() {
        this.configuredMessages.forEach(message => {
            // Set initials
            message.avatarInitials = this.getAvatarInitials(message.speaker);
            
            // Ensure each person has a distinct color
            if (!message.avatarColor && message.speaker) {
                message.avatarColor = DEFAULT_COLORS[message.speaker] || DEFAULT_COLORS.default;
            }
            
            // Generate style for configuration preview 
            message.previewStyle = `background-color: ${message.avatarColor}`;
        });
    }

    // Sample messages - default configuration
    getSampleMessages() {
        return [
            {
                id: 'msg-' + Date.now() + '-1',
                speaker: 'Service Cloud for Slack',
                time: this.formatTime(new Date()),
                content: 'Swarm request initiated for Case #' + this.caseNumber,
                isApp: true,
                avatarColor: DEFAULT_COLORS['Service Cloud for Slack']
            },
            {
                id: 'msg-' + Date.now() + '-2',
                speaker: 'Jennifer Hynes',
                time: this.formatTime(new Date()),
                content: 'Hi team, I need help with this customer issue ASAP.',
                isApp: false,
                avatarColor: DEFAULT_COLORS['Jennifer Hynes']
            },
            {
                id: 'msg-' + Date.now() + '-3',
                speaker: 'Brendan Sheridan',
                time: this.formatTime(new Date()),
                content: 'I can help with this. What\'s the customer reporting?',
                isApp: false,
                avatarColor: DEFAULT_COLORS['Brendan Sheridan']
            },
            {
                id: 'msg-' + Date.now() + '-4',
                speaker: 'Jennifer Hynes',
                time: this.formatTime(new Date()),
                content: 'They\'re having trouble with the newest product feature.',
                isApp: false,
                avatarColor: DEFAULT_COLORS['Jennifer Hynes']
            },
            {
                id: 'msg-' + Date.now() + '-5',
                speaker: 'Service Cloud for Slack',
                time: this.formatTime(new Date()),
                content: 'When you are done collaborating, you can finish the Swarm and records will be updated in Salesforce.',
                isApp: true,
                avatarColor: DEFAULT_COLORS['Service Cloud for Slack']
            }
        ];
    }

    // Format time like in Slack (e.g., "02:56 PM")
    formatTime(date) {
        return new Intl.DateTimeFormat('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        }).format(date);
    }

    // Start autoplay of messages
    startAutoPlay() {
        if (this._intervalId) {
            this.stopAutoPlay();
        }
        
        this.isPlaying = true;
        this._intervalId = setInterval(() => {
            this.showNextMessage();
            
            // Stop once we've shown all configured messages
            if (this.currentIndex >= this.configuredMessages.length) {
                this.stopAutoPlay();
            }
        }, this.effectiveAutoplayInterval * 1000);
    }

    // Stop autoplay
    stopAutoPlay() {
        if (this._intervalId) {
            clearInterval(this._intervalId);
            this._intervalId = null;
        }
        this.isPlaying = false;
    }

    // Show the next message in sequence
    showNextMessage() {
        if (this.currentIndex < this.configuredMessages.length && 
            this.messages.length < this.effectiveMaxMessages) {
            const nextMessage = {...this.configuredMessages[this.currentIndex]};
            // Add current time to each message
            nextMessage.time = this.formatTime(new Date());
            
            // Make sure we have avatar initials
            if (!nextMessage.avatarInitials) {
                nextMessage.avatarInitials = this.getAvatarInitials(nextMessage.speaker);
            }
            
            // Set avatar style
            nextMessage.avatarStyle = `background-color: ${nextMessage.avatarColor || DEFAULT_COLORS.default}`;
            
            // Add the message to the display list
            this.messages = [...this.messages, nextMessage];
            
            this.currentIndex++;
            
            // Auto-scroll to bottom when new message appears
            setTimeout(() => {
                const container = this.template.querySelector('.message-container');
                if (container) {
                    container.scrollTop = container.scrollHeight;
                }
            }, 100);
        }
    }
    
    // Update the avatar colors in the conversation view
    updateAvatarColors() {
        setTimeout(() => {
            // Force immediate style application to all avatars
            const avatars = this.template.querySelectorAll('lightning-avatar[data-avatar-color]');
            
            if (avatars.length > 0) {
                // Loop through each avatar and apply the color directly
                avatars.forEach(avatar => {
                    const color = avatar.dataset.avatarColor;
                    if (color) {
                        // Apply styles in multiple ways to ensure they take effect
                        avatar.style.setProperty('--slds-c-avatar-color-background', color);
                        avatar.style.setProperty('--avatar-color', color);
                        avatar.style.setProperty('--slds-c-avatar-radius-border', '50%');
                        avatar.style.borderRadius = '50%';
                        
                        // Try to find and modify the inner elements too
                        const innerAvatar = avatar.shadowRoot ? 
                            avatar.shadowRoot.querySelector('.slds-avatar') : null;
                        if (innerAvatar) {
                            innerAvatar.style.borderRadius = '50%';
                            innerAvatar.style.backgroundColor = color;
                        }
                    }
                });
                
                // Additional style force for all browsers
                const styleSheet = document.createElement('style');
                styleSheet.textContent = `
                    lightning-avatar.user-avatar,
                    lightning-avatar.app-avatar,
                    .slds-avatar {
                        --slds-c-avatar-color-background: var(--avatar-color) !important;
                        --slds-c-avatar-radius-border: 50% !important;
                        border-radius: 50% !important;
                    }
                    .slds-avatar__initials {
                        border-radius: 50% !important;
                    }
                `;
                this.template.querySelector('.slack-swarm-container').appendChild(styleSheet);
            }
        }, 50); // Slightly longer timeout to ensure DOM is ready
    }

    // Handle manual progression via down arrow
    handleNextMessage() {
        if (!this.isPlaying) {
            this.showNextMessage();
        }
    }

    // Toggle between auto and manual modes
    handleToggleAutoplay() {
        this.useAutoplay = !this.useAutoplay;
        
        // Save the autoplay setting
        this.saveConfiguration();
        
        if (this.useAutoplay) {
            this.startAutoPlay();
        } else {
            this.stopAutoPlay();
        }
        
        // Close the settings menu
        this.showSettingsMenu = false;
        window.removeEventListener('click', this.closeSettingsMenu);
    }

    // Reset the entire conversation
    handleReset() {
        this.stopAutoPlay();
        this.messages = [];
        this.currentIndex = 0;
        
        if (this.useAutoplay && !this.showConfigPanel) {
            this.startAutoPlay();
        } else if (!this.showConfigPanel) {
            this.showNextMessage();
        }
        
        // Close the settings menu
        this.showSettingsMenu = false;
        window.removeEventListener('click', this.closeSettingsMenu);
    }
    
    // Toggle configuration panel
    handleToggleConfig() {
        // Stop any active playback
        this.stopAutoPlay();
        this.showConfigPanel = !this.showConfigPanel;
        
        // Resume playback if we're closing the config panel
        if (!this.showConfigPanel) {
            this.handleReset();
        }
        
        // Close the settings menu
        this.showSettingsMenu = false;
        window.removeEventListener('click', this.closeSettingsMenu);
    }
    
    // CONFIGURATION PANEL METHODS
    
    // Add a new message to the configuration
    handleAddMessage() {
        if (this.configuredMessages.length < this.effectiveMaxMessages) {
            this.currentEditIndex = -1;
            this.currentMessageConfig = {
                id: 'msg-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
                speaker: '',
                content: '',
                isApp: false,
                avatarColor: DEFAULT_COLORS.default
            };
            this.openEditModal();
        }
    }
    
    // Edit an existing message in the configuration
    handleEditMessage(event) {
        const index = parseInt(event.currentTarget.dataset.index, 10);
        this.currentEditIndex = index;
        this.currentMessageConfig = { ...this.configuredMessages[index] };
        this.openEditModal();
    }
    
    // Delete a message from the configuration
    handleDeleteMessage(event) {
        const index = parseInt(event.currentTarget.dataset.index, 10);
        this.configuredMessages.splice(index, 1);
        this.configuredMessages = [...this.configuredMessages]; // Trigger reactivity
        
        // Save configuration after deleting a message
        this.saveConfiguration();
    }
    
    // Move a message up in the sequence
    handleMoveUp(event) {
        const index = parseInt(event.currentTarget.dataset.index, 10);
        if (index > 0) {
            const temp = this.configuredMessages[index];
            this.configuredMessages[index] = this.configuredMessages[index - 1];
            this.configuredMessages[index - 1] = temp;
            this.configuredMessages = [...this.configuredMessages]; // Trigger reactivity
        }
    }
    
    // Move a message down in the sequence
    handleMoveDown(event) {
        const index = parseInt(event.currentTarget.dataset.index, 10);
        if (index < this.configuredMessages.length - 1) {
            const temp = this.configuredMessages[index];
            this.configuredMessages[index] = this.configuredMessages[index + 1];
            this.configuredMessages[index + 1] = temp;
            this.configuredMessages = [...this.configuredMessages]; // Trigger reactivity
        }
    }
    
    // MODAL CONTROL METHODS
    
    @track showEditModal = false;
    
    openEditModal() {
        this.showEditModal = true;
    }
    
    closeEditModal() {
        this.showEditModal = false;
    }
    
    // Handle form field changes in the edit modal
    handleFormChange(event) {
        const field = event.target.name;
        let value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
        
        this.currentMessageConfig = { ...this.currentMessageConfig, [field]: value };
    }
    
    // Save the current message being edited
    handleSaveMessage() {
        if (this.validateMessageConfig()) {
            if (this.currentEditIndex === -1) {
                // Add new message
                const newMessage = { ...this.currentMessageConfig };
                newMessage.avatarInitials = this.getAvatarInitials(newMessage.speaker);
                this.configuredMessages.push(newMessage);
            } else {
                // Update existing message
                const updatedMessage = { ...this.currentMessageConfig };
                updatedMessage.avatarInitials = this.getAvatarInitials(updatedMessage.speaker);
                this.configuredMessages[this.currentEditIndex] = updatedMessage;
            }
            
            this.configuredMessages = [...this.configuredMessages]; // Trigger reactivity
            
            // Save configuration after editing a message
            this.saveConfiguration();
            
            this.closeEditModal();
        }
    }
    
    // Validate message configuration before saving
    validateMessageConfig() {
        // Basic validation - ensure required fields have values
        return this.currentMessageConfig.speaker.trim() !== '' && 
               this.currentMessageConfig.avatarColor.trim() !== '' && 
               this.currentMessageConfig.content.trim() !== '';
    }
    
    // Cancel editing and close the modal
    handleCancelEdit() {
        this.closeEditModal();
    }
    
    // Reset all messages to default
    handleResetToDefault() {
        this.configuredMessages = this.getSampleMessages();
        
        // Save configuration after resetting
        this.saveConfiguration();
    }

    // Return the appropriate CSS class for a message based on its type
    getMessageClass(message) {
        return message.isApp ? 'message app-message' : 'message user-message';
    }

    // Return the appropriate title for the edit modal
    get modalTitle() {
        return this.currentEditIndex === -1 ? 'Add New Message' : 'Edit Message';
    }

    // Return the appropriate label for the toggle button
    get toggleButtonLabel() {
        return this.useAutoplay ? 'Switch to Manual' : 'Switch to Auto';
    }

    // Toggle settings menu
    toggleSettingsMenu() {
        this.showSettingsMenu = !this.showSettingsMenu;
        
        // Add event listener to close menu when clicking outside
        if (this.showSettingsMenu) {
            setTimeout(() => {
                window.addEventListener('click', this.closeSettingsMenu);
            }, 0);
        }
    }
    
    // Close settings menu when clicking outside
    closeSettingsMenu = (event) => {
        const settingsContainer = this.template.querySelector('.settings-container');
        if (settingsContainer && !settingsContainer.contains(event.target)) {
            this.showSettingsMenu = false;
            window.removeEventListener('click', this.closeSettingsMenu);
        }
    }

    // Get avatar initials based on speaker name
    getAvatarInitials(speaker) {
        if (speaker === 'Service Cloud for Slack') return 'SC';
        
        return speaker.split(' ')
            .map(word => word.charAt(0))
            .join('');
    }

    // Update DOM after rendering
    renderedCallback() {
        // Apply avatar colors directly
        const avatars = this.template.querySelectorAll('.custom-avatar[data-color]');
        avatars.forEach(avatar => {
            const color = avatar.dataset.color;
            if (color) {
                avatar.style.backgroundColor = color;
            }
        });
    }
    
    // Update the color previews in the configuration panel
    updateConfigPreviewColors() {
        // Update color picker preview
        const colorPreviews = this.template.querySelectorAll('.color-preview[data-preview-color]');
        colorPreviews.forEach(preview => {
            const color = preview.dataset.previewColor;
            if (color) {
                preview.style.backgroundColor = color;
            }
        });
    }
    
    // Update the avatar color preview in the edit modal
    updateAvatarColorPreview() {
        if (this.showEditModal) {
            const colorInput = this.template.querySelector('lightning-input[name="avatarColor"]');
            if (colorInput) {
                // Add a visual color preview next to the color picker
                const label = colorInput.labels ? colorInput.labels[0] : null;
                if (label) {
                    label.style.color = this.currentMessageConfig.avatarColor;
                    label.style.fontWeight = 'bold';
                }
            }
        }
    }

    // Get the style for the color preview
    get colorPreviewStyle() {
        return `background-color: ${this.currentMessageConfig.avatarColor}`;
    }
    
    // Get initials for the color preview
    get colorPreviewInitials() {
        return this.currentMessageConfig.speaker ? 
            this.getAvatarInitials(this.currentMessageConfig.speaker) : 
            '?';
    }

    // Load configurations from local storage
    loadSavedConfiguration() {
        try {
            const savedConfig = localStorage.getItem(this.storageKey);
            if (savedConfig) {
                const parsedConfig = JSON.parse(savedConfig);
                this.configuredMessages = parsedConfig.messages || [];
                this.useAutoplay = parsedConfig.useAutoplay !== undefined ? 
                    parsedConfig.useAutoplay : this.useAutoplay;
                
                console.log('Loaded saved configuration:', this.configuredMessages.length, 'messages');
            }
        } catch (error) {
            console.error('Error loading saved configuration:', error);
            // If load fails, continue with default messages
        }
    }
    
    // Save configurations to local storage
    saveConfiguration() {
        try {
            const configToSave = {
                messages: this.configuredMessages,
                useAutoplay: this.useAutoplay,
                timestamp: new Date().toISOString()
            };
            
            localStorage.setItem(this.storageKey, JSON.stringify(configToSave));
            console.log('Configuration saved successfully');
        } catch (error) {
            console.error('Error saving configuration:', error);
            // Silently fail - the component will still work with current settings
        }
    }

    // Apply the configuration and return to the conversation view
    handleApplyConfig() {
        // Process all configured messages to ensure they have computed properties
        this.processConfiguredMessages();
        
        // Save configuration to localStorage
        this.saveConfiguration();
        
        // Apply configuration and close panel
        this.showConfigPanel = false;
        this.handleReset();
    }
}