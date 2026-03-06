({
    handleRecordUpdated : function(component, event, helper) {
        
        var changeType = event.getParams().changeType;
        component.set('v.showSpinner', true);
        
        if (changeType === "ERROR") { 
            console.log('Tech_Einstein_Predictions.Controller: handleRecordUpdated: changeType === ERROR');
            let error = component.get('v.recordError');
            console.log('Error: ' + error); 
            component.set('v.showSpinner', true);
            
        } else if (changeType === "LOADED") {
            console.log('Tech_Einstein_Predictions.Controller: handleRecordUpdated: changeType === LOADED');
            let acctRecord = component.get('v.simpleRecord');
            console.log('Tech_Einstein_Predictions.Controller: handleRecordUpdated: v.simpleRecord', JSON.parse(JSON.stringify(acctRecord)));
            
            helper.handleDataLoadAndChange(component, event, helper, acctRecord);
            
        } else if (changeType === "REMOVED") { 
            console.log('Tech_Einstein_Predictions.Controller: handleRecordUpdated: changeType === REMOVED');
            component.set('v.showSpinner', true);
            
        } else if (changeType === "CHANGED") { 
            console.log('Tech_Einstein_Predictions.Controller: handleRecordUpdated: changeType === CHANGED');
            let acctRecord = component.get('v.simpleRecord');
            console.log('Tech_Einstein_Predictions.Controller: handleRecordUpdated: v.simpleRecord', JSON.parse(JSON.stringify(acctRecord)));
            
            helper.handleDataLoadAndChange(component, event, helper, acctRecord);
            
        };
    }
})