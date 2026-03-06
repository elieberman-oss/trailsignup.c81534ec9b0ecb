public with sharing class TechSuccessProductCtrl {
    @AuraEnabled(cacheable=true)
    public static List<Product2> getProductList() {
        return [SELECT Id, Name, External_Id__c FROM Product2 WHERE External_Id__c = 'Tech.810'];
    }
}