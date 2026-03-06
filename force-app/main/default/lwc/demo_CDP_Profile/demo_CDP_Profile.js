import { LightningElement, api, track } from 'lwc'
import ICONS from '@salesforce/resourceUrl/Demo_CDP_Images';

export default class Demo_CDP_Profile extends LightningElement {
    backgroundImage = ICONS + '/background.png';
    serviceIcon = ICONS + '/service.svg';
    marketingIcon  = ICONS + '/marketing.svg';
    loyaltyIcon = ICONS + '/loyalty.svg';
    commerceIcon = ICONS + '/ltv.svg';
    dataIcon = ICONS + '/data.svg';

    @api title;
    @api cdpId;
    @api backgroundColor;
    @api lineNumber
    @api line1Icon;
    @api line1Label;
    @api line2Icon;
    @api line2Label
    @api line3Icon;
    @api line3Label;
    @api line4Icon;
    @api line4Label;
    @api line5Icon;
    @api line5Label;
    @api buttonText;
    @track lines;

    connectedCallback(){
        this.lines = [
            {Icon: this.getIcon(this.line1Icon), Label: this.line1Label},
            {Icon: this.getIcon(this.line2Icon), Label: this.line2Label},
            {Icon: this.getIcon(this.line3Icon), Label: this.line3Label},
            {Icon: this.getIcon(this.line4Icon), Label: this.line4Label},
            {Icon: this.getIcon(this.line5Icon), Label: this.line5Label},
        ]

        this.lines.splice(parseInt(this.lineNumber),5);
    }

    get getBGColor(){
        return `background-color:${this.backgroundColor};`
    }

    getIcon(icon){
        switch(icon){
            case 'Service':
                return this.serviceIcon;
            case 'Marketing':
                return this.marketingIcon;
            case 'Loyalty Management':
                return this.loyaltyIcon;
            case 'Commerce':
                return this.commerceIcon;
            case 'Cloud Storage':
                return this.dataIcon;
            default:
                return this.serviceIcon;
        }
    }
}