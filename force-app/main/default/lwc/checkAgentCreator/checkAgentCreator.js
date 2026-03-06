import { LightningElement, api, wire } from 'lwc';
import { getObjectInfo } from 'lightning/uiObjectInfoApi';
import { FlowAttributeChangeEvent } from 'lightning/flowSupport';
export default class ObjectChecker extends LightningElement {
@api objectName; // This will be set via Lightning page parameter
@api showInstructions = false;
instructions = 'In order to use this app, you must first install the Agent Creator app from the Demo Store. To install, enable agentforce and install the agent creator, as documented in this canvas: https://salesforce.enterprise.slack.com/docs/T01G0063H29/F08BT91965A';
@wire(getObjectInfo, { objectApiName: '$objectName' })
wiredObjectInfo({ error, data }) {
if (error) {
this.showInstructions = true;
} else if (data) {
this.showInstructions = false;
}
this.dispatchFlowValueChangeEvent();
}
get showInstructionsValue() {
    return this.showInstructions;
}
dispatchFlowValueChangeEvent() {
    const attributeChangeEvent = new FlowAttributeChangeEvent('showInstructions', this.showInstructions);
    this.dispatchEvent(attributeChangeEvent);
    }
}