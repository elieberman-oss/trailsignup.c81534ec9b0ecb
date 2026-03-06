import { api, LightningElement } from 'lwc';

export default class Demo_CDP_ProfileImage extends LightningElement {
    @api imageUrl;
    @api name;
    @api address;
}