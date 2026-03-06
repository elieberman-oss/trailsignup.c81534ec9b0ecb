({
    toggleSection : function(component, event, helper) {
        component.set('v.isSidebarCollapsed', !component.get('v.isSidebarCollapsed'));
    },
    doRender : function(component, event, helper) {
        // Find the external div by its class name
        var externalDivs = document.getElementsByClassName('button-container-a11y');
        
        // Check if we found any
        if (externalDivs.length > 0) {
            var externalDiv = externalDivs[0]; // Get the first instance if there are multiple
            //console.log('externalDiv',externalDiv.offsetWidth);
            var icon =  document.getElementById('einstein-button-icon');
            //console.log('icon', icon);
            if (icon) {
                icon.style.right = externalDiv.offsetWidth + 'px';
            }
            var multipleIcons = document.getElementsByClassName('einstein-icon-container');
            if (multipleIcons.length > 0 ){
                for(var i = 0; i < multipleIcons.length; i++) {
                    multipleIcons[i].style.right = externalDiv.offsetWidth + 'px';
                }
            }
        } else {
            console.log("No external div found with the specified class.");
        }
    }
})