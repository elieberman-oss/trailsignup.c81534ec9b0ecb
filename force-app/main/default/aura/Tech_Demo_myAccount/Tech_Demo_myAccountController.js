({
    init : function(component, event, helper) {
        var ProdName = component.get("v.ProdName");
        var ServiceLevel = component.get("v.ServiceLevel");
        var Header1 = component.get("v.Header1");
        var Detail1 = component.get("v.Detail1");
        var Header2 = component.get("v.Header2");
        var Detail2 = component.get("v.Detail2");
        var ProdName2 = component.get("v.ProdName2");
        var Header3 = component.get("v.Header3");
        var Detail3 = component.get("v.Detail3");
        var Header4 = component.get("v.Header4");
        var Detail4 = component.get("v.Detail4");
        var ButtonLink = component.get("v.ButtonLink");
        let data = {
            installedProducts: [
                {
                    image: 'https://vlocitydemodx-cdn.herokuapp.com/content/industry/cmt/commsB2C/youtubetv-logo.png',
                    title: ProdName,
                    status: 'Active',
                    id: '02iHo000009PVQtAAM',
                    details: [
                        {
                            label: ServiceLevel,
                            value: ''
                        },
                        {
                            label: Header1,
                            value: Detail1
                        },
                        {
                            label: Header2,
                            value: Detail2
                        }
                    ],
                    button: 'Change Plan'
                },
                {
                    image: 'https://vlocitydemodx-cdn.herokuapp.com/content/industry/cmt/commsB2C/youtubetv-logo.png',
                    title: ProdName2,
                    status: 'Active',
                    id: '02iHo000009PVQuAA2',
                    details: [
                        {
                            label: Header3,
                            value: Detail3
                        },
                        {
                            label: Header4,
                            value: Detail4
                        }
                    ]
                }
            ],
            premiumServices: [
                {
                    title: 'Spotify',
                    image: 'https://vlocitydemodx-cdn.herokuapp.com/content/industry/cmt/commsB2C/spotify-logo.png'
                },
                {
                    title: 'Netflix',
                    image: 'https://vlocitydemodx-cdn.herokuapp.com/content/industry/cmt/commsB2C/netflix-logo.png'
                },
                {
                    title: 'HBO MAX',
                    image: 'https://logos-world.net/wp-content/uploads/2022/01/HBO-Max-Logo.png'
                },
                {
                    title: 'Disney+',
                    image: 'https://vlocitydemodx-cdn.herokuapp.com/content/industry/cmt/commsB2C/disneyplus-logo.png'
                },
                {
                    title: 'NordVPN',
                    image: 'https://vlocitydemodx-cdn.herokuapp.com/content/industry/cmt/commsB2C/nord-vpn-logo.png'
                }
            ],
            previousStatements: [
                {
                    statement: 'Billing Cycle - 6/1/2022',
                    dueDate: '07/01/2022',
                    balance: '$108.33',
                    balanceDue: '$108.33'
                },
                {
                    statement: 'Billing Cycle - 5/1/2022',
                    dueDate: '07/01/2022',
                    balance: '$59.00',
                    balanceDue: '$59.00'
                },
                {
                    statement: 'Billing Cycle - 4/1/2022',
                    dueDate: '07/01/2022',
                    balance: '$59.00',
                    balanceDue: '$59.00'
                },
                {
                    statement: 'Billing Cycle - 3/1/2022',
                    dueDate: '07/01/2022',
                    balance: '$59.00',
                    balanceDue: '$59.00'
                },
                {
                    statement: 'Billing Cycle - 2/1/2022',
                    dueDate: '07/01/2022',
                    balance: '$59.00',
                    balanceDue: '$59.00'
                },
                {
                    statement: 'Billing Cycle - 1/1/2022',
                    dueDate: '07/01/2022',
                    balance: '$59.00',
                    balanceDue: '$59.00'
                }
            ],
            hardware: [
                {
                    name: 'Welo W334 - 10G',
                    image: 'https://cdn1.iconfinder.com/data/icons/jetflat-devices-vol-2/90/009_089_refresh_reload_data_base_database_rack_server_backup-512.png',
                    warranty: true,
                    id: '02iHo000009PVQvAA2',
                    avgUpTime: 24
                },
                {
                    name: 'Mounting Equipment',
                    image: 'https://www.eaton.com/content/dam/eaton/products/server-racks-enclosures-airflow-management/racks-enclosures/mounting-hardware/cage-nuts-screws-b-line-mounting-hardware.jpg',
                    warranty: false,
                    id: '02iHo000009PVQwAAM',
                    avgUpTime: 24
                },
                {
                    name: 'Power Cable',
                    image: 'https://cdn1.iconfinder.com/data/icons/jetflat-devices-vol-2/90/009_089_refresh_reload_data_base_database_rack_server_backup-512.png',
                    warranty: true,
                    id: '02iHo000009PVQxAAM',
                    avgUpTime: 24
                }
            ]
            
        };
        component.set('v.data', data);
    },
    navToRecord: function(component, event, helper) {
        let recId = event.target.dataset.recid;
        console.log('recId', recId);
        var navEvt = $A.get("e.force:navigateToSObject");
        navEvt.setParams({
            "recordId": recId,
            "slideDevName": "details"
        });
        navEvt.fire();
    },
    openCommunityPage: function(component, event, helper) {
        window.open('https://techidoapril2023.my.site.com/b2bsm/s/', '_blank');
    }    
    
    
    
})