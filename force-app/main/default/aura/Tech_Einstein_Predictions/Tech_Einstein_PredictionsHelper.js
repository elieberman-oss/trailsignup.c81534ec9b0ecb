({
    handleDataLoadAndChange : function(component, event, helper, acctRecord) {
        
        component.set('v.showSpinner', true);
        
        let data = {
            predictionValue: acctRecord.Tech_Prediction_Percentage__c,
            predictionTitle: acctRecord.Tech_Prediction_Label__c ? acctRecord.Tech_Prediction_Label__c : 'Use Prediction section of page layout to update data',
            vsLastChange: acctRecord.Tech_vs_Last_Change__c,
            factors: [
                {
                    factorValue: acctRecord.Tech_Prediction_Factor_1_Percentage__c,
                    factorDescription: acctRecord.Tech_Prediction_Factor_1_Label__c
                },
                {
                    factorValue: acctRecord.Tech_Prediction_Factor_2_Percentage__c,
                    factorDescription: acctRecord.Tech_Prediction_Factor_2_Label__c
                },
                {
                    factorValue: acctRecord.Tech_Prediction_Factor_3_Percentage__c,
                    factorDescription: acctRecord.Tech_Prediction_Factor_3_Label__c
                }
            ],
            howToImprove: [
                {
                    factorValue: acctRecord.Tech_Prediction_Improve_1_Percentage__c,
                    factorDescription: acctRecord.Tech_Prediction_Improve_1_Label__c 
                },
                {
                    factorValue: acctRecord.Tech_Prediction_Improve_2_Percentage__c,
                    factorDescription: acctRecord.Tech_Prediction_Improve_2_Label__c 
                },
                {
                    factorValue: acctRecord.Tech_Prediction_Improve_3_Percentage__c,
                    factorDescription: acctRecord.Tech_Prediction_Improve_3_Label__c 
                }
            ]
        };
        
        console.log('Tech_Einstein_PredictionHelper: handleDataLoadAndChange: data:', data);
        
        setTimeout(function(){
            component.set('v.showSpinner', false);
            component.set('v.data', data);
        }, 1000);
    }
})