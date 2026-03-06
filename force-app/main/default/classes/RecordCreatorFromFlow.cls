public class RecordCreatorFromFlow {
@InvocableMethod
public static List<String> createRecord(List<RecordCreationRequest> requests) {
List<String> recordIds = new List<String>();    
for (RecordCreationRequest request : requests) {
// Create a new SObject instance dynamically
SObject newRecord = Schema.getGlobalDescribe().get(request.objectName).newSObject();

// Set the fields
newRecord.put('Name', request.name);
newRecord.put('agentcreator__AgentType__c', request.agentType);
newRecord.put('agentcreator__CompanyName__c', request.companyName);
newRecord.put('agentcreator__CompanyWebsite__c', request.companyWebsite);
newRecord.put('agentcreator__Domain__c', request.domain);
newRecord.put('agentcreator__Role__c', request.role);
newRecord.put('agentcreator__Description__c', request.spec);
newRecord.put('agentcreator__Status__c', request.status);

// Insert the record
insert newRecord;
    
// Add the ID of the newly created record to the list
recordIds.add(newRecord.Id);
}
// Return the list of record IDs (which will contain only one ID)
return recordIds;    
}
// Define the data structure for the input variables
public class RecordCreationRequest {
@InvocableVariable(required=true)
public String objectName;

@InvocableVariable(required=true)
public String name;

@InvocableVariable(required=true)
public String agentType;

@InvocableVariable(required=true)
public String companyName;

@InvocableVariable(required=true)
public String companyWebsite;

@InvocableVariable(required=true)
public String domain;

@InvocableVariable(required=true)
public String role;

@InvocableVariable(required=true)
public String spec;

@InvocableVariable(required=true)
public String status;
}
}