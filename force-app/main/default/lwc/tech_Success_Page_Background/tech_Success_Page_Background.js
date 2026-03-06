import { LightningElement,api,track,wire } from 'lwc';
import BG_IMG from '@salesforce/resourceUrl/Tech_Success_Background_Img';
import { NavigationMixin } from 'lightning/navigation';
import getProductList from "@salesforce/apex/TechSuccessProductCtrl.getProductList";

export default class Tech_Success_Page_Background extends NavigationMixin(LightningElement) {
    @api pageBgUrl;
    @api checkoutUrl;
    @api bannerColor;
    @api textColor;
    @api bannerText;
    @api btnColor;
    @api btnTextColor;
    @api btnColorHover;
    @api btnTextHover;
    @api btnText;
    @api bannerLink;
    product;
    @wire(getProductList)
    wiredProduct({error, data}) {
        if (data) {
            this.product = data[0];
        } else if (error) {
            console.log('Something went wrong:', error);
        }
    }
    bgImg = BG_IMG;
    checkoutUrl;
    a_Record_URL;

    connectedCallback() {
        this.a_Record_URL = window.location.origin;
        this[NavigationMixin.GenerateUrl]({
            type: 'standard__recordPage',
            attributes: {
                recordId: this.product?.Id,
                objectApiName: 'Product2',
                actionName: 'view',
            },
        }).then((url) => {
            this.checkoutUrl = url;
        });
    }

    navigateToProduct() {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: this.product?.Id,
                objectApiName: 'Product2',
                actionName: 'view',
            },
            type: 'standard__webPage',
            attributes: {
                url: window.open(this.a_Record_URL + '/b2bsm/s/product/' + this.product?.Id, "_self")
            }
        });
    }

    renderedCallback() {
        this.template
            .querySelector(".banner")
            .style.setProperty("--banner-text-color", this.textColor);
        
        this.template
            .querySelector(".banner")
            .style.setProperty("--banner-bg-color", this.bannerColor);

        this.template
            .querySelector(".checkoutBtn")
            .style.setProperty("--btn-text-color", this.btnTextColor);

        this.template
            .querySelector(".checkoutBtn")
            .style.setProperty("--btn-bg-color", this.btnColor);

        this.template
            .querySelector(".checkoutBtn")
            .style.setProperty("--btn-bg-hover", this.btnColorHover);

        this.template
            .querySelector(".checkoutBtn")
            .style.setProperty("--btn-text-hover", this.btnTextHover);
    }
}