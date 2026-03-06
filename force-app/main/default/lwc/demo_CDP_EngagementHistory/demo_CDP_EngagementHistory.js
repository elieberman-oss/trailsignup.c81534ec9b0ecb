import { LightningElement, api, track } from 'lwc';
import ICONS from '@salesforce/resourceUrl/Demo_CDP_Images';

export default class Demo_CDP_EngagementHistory extends LightningElement {
    serviceIcon = ICONS + '/service.svg';
    marketingIcon  = ICONS + '/marketing.svg';
    loyaltyIcon = ICONS + '/loyalty.svg';
    commerceIcon = ICONS + '/ltv.svg';
    dataIcon = ICONS + '/data.svg';
    cdpIcon = ICONS + '/cdp.svg';

    @api title;
    @api isTabShown
    @api tab1Label;
    @api tab2Label;
    @api activityNumber;
    @api activityIcon1;
    @api subject1;
    @api activityCategory1;
    @api contentLine1_1;
    @api contentLine2_1;
    @api activityDateTime1;
    @api activityIcon2;
    @api subject2;
    @api activityCategory2;
    @api contentLine1_2;
    @api contentLine2_2;
    @api activityDateTime2;
    @api activityIcon3;
    @api subject3;
    @api activityCategory3;
    @api contentLine1_3;
    @api contentLine2_3;
    @api activityDateTime3;
    @api activityIcon4;
    @api subject4;
    @api activityCategory4;
    @api contentLine1_4;
    @api contentLine2_4;
    @api activityDateTime4;
    @api activityIcon5;
    @api subject5;
    @api activityCategory5;
    @api contentLine1_5;
    @api contentLine2_5;
    @api activityDateTime5;
    @api viewAllLabel;
    

    @track activities;

    getActivityIcon(activity){
        switch(activity){
            case 'Call':
                return 'standard:call';
            case 'Email':
                return 'standard:email';
            case 'Mobile':
                return 'custom:custom110';
            case 'Web':
                return 'standard:channel_programs';
            case 'Engagement':
                return 'standard:employee_job';
            default:
                return 'standard:email';
        }
    }

    getCategoryIcon(category){
        switch(category){
            case 'Service':
                return this.serviceIcon;
            case 'Marketing':
            case 'Interaction Studio':
                return this.marketingIcon;
            case 'Loyalty Management':
                return this.loyaltyIcon;
            case 'Commerce':
                return this.commerceIcon;
            case 'Cloud Storage':
                return this.dataIcon;
            case 'CDP':
                return this.cdpIcon;
            default:
                return this.serviceIcon;
        }
    }

    connectedCallback(){
        this.activities = [
            {
                ActivityIcon: this.getActivityIcon(this.activityIcon1),
                Subject: this.subject1,
                ActivityCategory:this.activityCategory1,
                CategoryIcon: this.getCategoryIcon(this.activityCategory1),
                ContentLine1: this.contentLine1_1,
                ContentLine2: this.contentLine2_1,
                ActivityDateTime: this.activityDateTime1
            },
            {
                ActivityIcon: this.getActivityIcon(this.activityIcon2),
                Subject: this.subject2,
                ActivityCategory:this.activityCategory2,
                CategoryIcon: this.getCategoryIcon(this.activityCategory2),
                ContentLine1: this.contentLine1_2,
                ContentLine2: this.contentLine2_2,
                ActivityDateTime: this.activityDateTime2
            },
            {
                ActivityIcon: this.getActivityIcon(this.activityIcon3),
                Subject: this.subject3,
                ActivityCategory:this.activityCategory3,
                CategoryIcon: this.getCategoryIcon(this.activityCategory3),
                ContentLine1: this.contentLine1_3,
                ContentLine2: this.contentLine2_3,
                ActivityDateTime: this.activityDateTime3
            },
            {
                ActivityIcon: this.getActivityIcon(this.activityIcon4),
                Subject: this.subject4,
                ActivityCategory:this.activityCategory4,
                CategoryIcon: this.getCategoryIcon(this.activityCategory4),
                ContentLine1: this.contentLine1_4,
                ContentLine2: this.contentLine2_4,
                ActivityDateTime: this.activityDateTime4
            },
            {
                ActivityIcon: this.getActivityIcon(this.activityIcon5),
                Subject: this.subject5,
                ActivityCategory:this.activityCategory5,
                CategoryIcon: this.getCategoryIcon(this.activityCategory5),
                ContentLine1: this.contentLine1_5,
                ContentLine2: this.contentLine2_5,
                ActivityDateTime: this.activityDateTime5
            },
        ]

        this.activities.splice(parseInt(this.activityNumber),5);
    }
}