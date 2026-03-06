import { LightningElement, api, wire } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';
import CONTACT_NAME from '@salesforce/schema/Contact.Name';
export default class HelloWorld extends LightningElement {
    @api recordId;

    @api Location ='Zurich, Switzerland';
    @api Avatar = 'https://www.lightningdesignsystem.com/assets/images/avatar2.jpg';
    
    @api Attr1Label ='Customer ID';
    @api Attr1Value = '12422311';
    @api Attr1Icon = 'utility:identity';

    @api Attr2Label ='Email Address';
    @api Attr2Value = 'demo@example.com';
    @api Attr2Icon = 'utility:email';

    @api Attr3Label ='Loyalty Status';
    @api Attr3Value = 'Silver';    
    @api Attr3Icon = 'utility:favorite';
    
    @api Attr4Label ='Segments';
    @api Attr4Value = 'Frequent Shoppers';    
    @api Attr4Icon = 'utility:chart';    

    @api Attr5Label ='Lifetime Value';
    @api Attr5Value = '$2,433.24';    
    @api Attr5Icon = 'utility:cart';     

    @api Attr6Label ='Propensity to Purchase';
    @api Attr6Value = 'More Likely';      
    @api Attr6Bar = 80;
    @api Attr6Icon = 'utility:magicwand';    

    @api Attr7Label ='Engagement Score';
    @api Attr7Value = '84 %';      
    @api Attr7DescriptionLine1 = 'Highly Engaged';
    @api Attr7DescriptionLine2 = 'Compared to 12k similar audience';
    @api Attr7Icon = 'utility:magicwand';    
    
    
    @wire(getRecord, { recordId: '$recordId', fields: [CONTACT_NAME] }) contactRecord;
    get contactName() {
      return getFieldValue(this.contactRecord.data, CONTACT_NAME);
    }
}