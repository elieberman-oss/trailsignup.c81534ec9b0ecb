public class KnowledgeSearchFromFlow {
@InvocableMethod(label='Search Knowledge Articles' description='Search for Knowledge Articles based on a search term')
public static List<KnowledgeArticleResult> searchKnowledgeArticles(List<SearchTerm> searchTerms) {
List<KnowledgeArticleResult> results = new List<KnowledgeArticleResult>();

for (SearchTerm term : searchTerms) {
List<KnowledgeArticleVersion> articles = [SELECT Title, UrlName, ArticleNumber FROM KnowledgeArticleVersion WHERE PublishStatus = 'Online' AND Language = 'en_US' AND Title LIKE :('%' + term.searchTerm + '%') LIMIT 1];

for (KnowledgeArticleVersion article : articles) {
KnowledgeArticleResult result = new KnowledgeArticleResult();
result.title = article.Title;
result.id = article.ArticleNumber;
result.url = URL.getOrgDomainUrl().toExternalForm() + '/articles/' + article.UrlName;
results.add(result);
}
}

return results;
}

public class SearchTerm {
@InvocableVariable(required=true description='Search term to find Knowledge Articles')
public String searchTerm;
}

public class KnowledgeArticleResult {
@InvocableVariable(description='Title of the Knowledge Article')
public String title;

@InvocableVariable(description='ID of the Knowledge Article')
public String id;

@InvocableVariable(description='URL of the Knowledge Article')
public String url;
}
}