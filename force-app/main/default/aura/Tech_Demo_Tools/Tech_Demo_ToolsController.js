({
    onInit : function(component, event, helper) {
    },

    
    handleClick1 : function(component, event, helper) {
        var flow = component.find("flow1");
        flow.startFlow("Tech_Run_Pipeline_Management_Agent");
	},
    handleClick2 : function(component, event, helper) {
        var flow = component.find("flow2");
        flow.startFlow("Tech_Sales_Reset_Exec_Dashboard");
	},

    //Flow Status Change
    statusChange : function (component, event, helper) {
        //Check Flow Status
        if (event.getParam('status') === "FINISHED_SCREEN" || event.getParam('status') === "FINISHED") {
            var toastEvent = $A.get("e.force:showToast");
            toastEvent.setParams({
                title: "Success!",
                message: "Request executed successfully!",
                type: "success"
            });
            toastEvent.fire();
            $A.get("e.force:closeQuickAction").fire();
            $A.get('e.force:refreshView').fire();
        } else if (event.getParam('status') === "ERROR") {
            component.set("v.hasError", true);
        }
    }
})