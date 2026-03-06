({
	collapse : function(component) {
        var collapsed = component.get("v.collapsed");			
        if ( collapsed == true){
            component.set("v.collapsed", false);            
        }else{
            component.set("v.collapsed", true);
        };
    }
})