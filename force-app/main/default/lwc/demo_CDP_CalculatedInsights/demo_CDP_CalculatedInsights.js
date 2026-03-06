import { LightningElement, api, track } from 'lwc';
import ICONS from '@salesforce/resourceUrl/Demo_CDP_Images';
import Title from '@salesforce/schema/Contact.Title';

export default class Demo_CDP_CalculatedInsights extends LightningElement {
    commerceIcon = ICONS + '/ltv.svg';
    engagementIcon = ICONS + '/engagement.svg';
    successIcon = ICONS + '/success.svg';
    analyticsIcon = ICONS + '/analytics.svg';
    marketingIcon = ICONS + '/marketing.svg';
    cdpIcon = ICONS + '/cdp.svg';

    @api title;
    @api number;
    @api icon1;
    @api label1;
    @api value1;
    @api icon2;
    @api label2;
    @api value2;
    @api icon3;
    @api label3;
    @api value3;
    @api icon4;
    @api label4;
    @api value4;
    @api icon5;
    @api label5;
    @api value5;

    @track lines;

    connectedCallback(){
        this.lines = [
            {Icon: this.getIcon(this.icon1), Label: this.label1, Value: this.value1},
            {Icon: this.getIcon(this.icon2), Label: this.label2, Value: this.value2},
            {Icon: this.getIcon(this.icon3), Label: this.label3, Value: this.value3},
            {Icon: this.getIcon(this.icon4), Label: this.label4, Value: this.value4},
            {Icon: this.getIcon(this.icon5), Label: this.label5, Value: this.value5},
        ]

        this.lines.splice(parseInt(this.number),5);
    }

    getIcon(icon){
        switch(icon){
            case 'Commerce':
                return this.commerceIcon;
            case 'Engagement':
                return this.engagementIcon;
            case 'Success':
                return this.successIcon;
            case 'Analytics':
                return this.analyticsIcon;
            case 'Marketing':
                return this.marketingIcon;
            case 'CDP':
                return this.cdpIcon;
            default:
                return this.commerceIcon;
        }
    }
}