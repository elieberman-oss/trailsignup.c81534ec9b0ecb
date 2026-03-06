public class Tech_WebsiteDemoController {
    
    public String contactURL { get; private set; }

    public Tech_WebsiteDemoController() {
        Contact techContact = [
            SELECT External_ID__c,External_Web_SDR_URL__c 
            FROM Contact 
            WHERE External_ID__c = 'Tech.952' 
            LIMIT 1
        ];

        if (techContact != null && techContact.External_Web_SDR_URL__c != null) {
            this.contactURL = 'https://' + techContact.External_Web_SDR_URL__c;
        } else {
            this.contactURL = ''; // Fallback for when the contact or URL is not found
        }
    }
}