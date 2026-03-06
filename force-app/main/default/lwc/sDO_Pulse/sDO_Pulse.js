import { LightningElement, api, wire, track } from 'lwc';
import { loadScript } from 'lightning/platformResourceLoader';
import { CurrentPageReference } from 'lightning/navigation';


// ----------------------------------------
// Import Apex Methods
// ----------------------------------------
import generateJWT from '@salesforce/apex/SDO_Pulse_Token_Generator.generateJWT';
// import getTableauEnv from '@salesforce/apex/SDO_Pulse_Token_Generator.getTableauEnv';



// ----------------------------------------
// Import Embedding Library
// ----------------------------------------
import tableau_embedding_3_10 from '@salesforce/resourceUrl/tableau_embedding_3_10';

export default class Pulse extends LightningElement {
    _pulse = null;
    _tableau = null;
    cloudName = 'Sales_Cloud';
    jsLoaded = false;
    server;
    site;
    tokenType = 'SSO';
    // ts_ca_user_id = 'sales.cloud@p4sf.demo'; 

    @api pulseHeight;

    @api tableau_pod_url;
    @api tableau_site_name;
    @api pulseViewUrl;

    @api ts_ca_iss; 
    @api ts_ca_kid; 
    @api ts_ca_secret;

    @api ts_ca_user_id;

    @wire(CurrentPageReference) pageRef;


    // @wire(getTableauEnv)
    // wiredTabEnvs({ error, data }){
    //     if (data) {
    //         if (data.length > 0) {

    //             this.server = data[0];
    //             this.site = data[1];

    //             this.initView();
    //         }
    //     }  else if (error) {
    //         if (error.body && error.body.message) {
    //             console.error(`Pulse: Error wiring in Environment Details: ${error.body.message}`);
    //         }
    //     }
    // }

    connectedCallback() {
        const onScriptLoad = () => {
            if (this.jsLoaded) {
                return;
            }
            if (!window.tabEmbLib) {
                throw new Error('tabEmblib not found');
            }
            this._tableau = window.tabEmbLib;
            this.jsLoaded = true;
        }

        if (!this.tableau_pod_url) {
            this.tableau_pod_url = 'https://10ax.online.tableau.com';
        }
        if (!this.tableau_site_name) {
            this.tableau_site_name = 'demoversesdo';
        }
        if (!this.pulseViewUrl) {
            this.pulseViewUrl = 'https://10ax.online.tableau.com/pulse/site/demoversesdo/';
        }
        if (!this.ts_ca_iss) {
            this.ts_ca_iss = '80d0666d-7ff2-41c2-946b-5770ce928bdd';
        }
        if (!this.ts_ca_kid) {
            this.ts_ca_kid = '3293049e-0a10-4e93-bb0a-5263cfe4d838';
        }
        if (!this.ts_ca_secret) {
            this.ts_ca_secret = 'D+QfLfAT7eYrCZg/nm9Q7DzlqLXbzAGdEfMjzgqzb0c=';
        }
        if (!this.ts_ca_user_id) {
            this.ts_ca_user_id = 'sales.cloud@p4sf.demo';
        }





        if (!this.jsLoaded) {
            return loadScript(this, tableau_embedding_3_10)
            .then(() => {
                onScriptLoad();
                
                this._pulse = new this._tableau.TableauPulse();
                return generateJWT({ tokenType: 'SSO' , ts_ca_iss:this.ts_ca_iss ,ts_ca_kid:this.ts_ca_kid,ts_ca_secret:this.ts_ca_secret , ts_ca_user_id:this.ts_ca_user_id});
            })
            .then(result => {
                this.jwt = result;
                console.log('Link to decode JWT: ' + 'https://jwt.io/#debugger-io?token=' + this.jwt);
                this.initView();
            })
            .catch(error => {
                // Handle error
                console.log("connectedCallback error: " + JSON.stringify(error));
            });
        }
    }
    
    get tableauContainer() {
        return this.template.querySelector('.tableau-target-div');
    }

    // get viewUrl() {
    //     console.log(`Attempting to retrieve from ${this.server + '/pulse/site/' + this.site + '/'}`); //?p4sf=y
    //     return this.server + '/pulse/site/' + this.site + '/'; // ?p4sf=y
    // }
    
    initView() {
        if (this.jwt && this.tableau_pod_url) {
            const container = this.tableauContainer;
            while (container.firstChild) {
                container.removeChild(container.firstChild);
            }
            document.title = "Tableau Pulse | Salesforce";

            if (this.pageRef && this.pageRef.type === 'standard__navItemPage') {
                this._pulse.height = '1250px';
            } else {
                // Otherwise, use the pulseHeight property
                this._pulse.height = this.pulseHeight + 'px';
            }
        


            this._pulse.width = '100%';
            this._pulse.src = this.pulseViewUrl;
            this._pulse.token = this.jwt;
            this._pulse.disableVersionCheck = true;
            this._pulse.forceTokenSync = true;
            
            container.textContent = '';
            container.appendChild(this._pulse);

        }

    }

}