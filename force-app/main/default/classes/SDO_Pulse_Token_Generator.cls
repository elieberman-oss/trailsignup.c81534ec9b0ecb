public with sharing class SDO_Pulse_Token_Generator {
    private static String ts_ca_iss;
    private static String ts_ca_kid;
    private static String ts_ca_secret;
    private static String ts_ca_user_id;

    // private static void getTokenVars() {
    //     ts_ca_iss = '80d0666d-7ff2-41c2-946b-5770ce928bdd';
    //     ts_ca_kid = '3293049e-0a10-4e93-bb0a-5263cfe4d838';
    //     ts_ca_secret = 'D+QfLfAT7eYrCZg/nm9Q7DzlqLXbzAGdEfMjzgqzb0c=';
        
    //     ts_ca_user_id = 'sales.cloud@p4sf.demo';
    // }
        
    // @AuraEnabled(cacheable=true)
    // public static List<String> getTableauEnv() {

    //     String tableau_pod_url = 'https://10ax.online.tableau.com';
    //     String tableau_site_name = 'demoversesdo';

    //     List<String> tableau_env = new List<String>();
    //     tableau_env.add(tableau_pod_url);
    //     tableau_env.add(tableau_site_name);

    //     return tableau_env;
    // }

    private static String base64UrlEncode(Blob input) {
        String output = EncodingUtil.base64Encode(input);
        output = output.replace('+', '-');
        output = output.replace('/', '_');
        output = output.replace('=', '');
        return output;
    }

    public static List<String> getTableauClaims(String input) { 
        List<String> scopes;
        if (input == 'SSO') {
            // Add tableau scopes (List)
            scopes = new List<String>{
                'tableau:views:embed',
                'tableau:views:embed_authoring',
                'tableau:metrics:embed',
                'tableau:insights:embed',
                'tableau:insights_summary:create'
            };
        } else if (input == 'REST_API') {
            // Add tableau scopes (List)
            scopes = new List<String>{
                'tableau:content:read',
                'tableau:views:download',
                'tableau:views:embed',
                'tableau:views:embed_authoring',
                'tableau:metrics:embed',
                'tableau:insights_summary:create'
            };
        }
        return scopes;
    }
   
    @AuraEnabled(cacheable=false)
    // public static String generateJWT(String tokenType) {
    public static String generateJWT(String tokenType, String ts_ca_iss , String ts_ca_kid, String ts_ca_secret, String ts_ca_user_id) {

        // getTokenVars();
        // Header (Map)
        Map<String, String> header = new Map<String, String>();
        header.put('alg', 'HS256');
        header.put('iss', ts_ca_iss);
        header.put('kid', ts_ca_kid);
        header.put('typ', 'JWT');
        // Claims (Map)
        Map<String, Object> claims = new Map<String, Object>();
        claims.put('iss', ts_ca_iss);
        // Add expiration
        Datetime now = Datetime.now();
        Datetime exp = now.addMinutes(5);
        claims.put('exp', exp.getTime()/1000); // Convert to seconds
        // Add UUID
        Blob base = Crypto.GenerateAESKey(128);
        String h = EncodingUtil.ConvertTohex(base);
        String uuid = h.SubString(0,8)+ '-' + h.SubString(8,12) + '-' + h.SubString(12,16) + '-' + h.SubString(16,20) + '-' + h.substring(20);
        claims.put('jti', uuid); 
        claims.put('aud', 'tableau');
        // claims.put('sub', getCurrentUserUsername());
        claims.put('sub', ts_ca_user_id);
        List<String> scp = getTableauClaims(tokenType);
        claims.put('scp', scp);
        // Encode Header and Claims
        String encodedHeader = base64UrlEncode(Blob.valueOf(JSON.serialize(header)));
        String encodedClaims = base64UrlEncode(Blob.valueOf(JSON.serialize(claims)));
        // Create JWT
        String jwt = encodedHeader + '.' + encodedClaims;
        // Sign JWT 
        Blob hmacData = Crypto.generateMac('hmacSHA256', Blob.valueOf(jwt), Blob.valueOf(ts_ca_secret));
        // Encode JWT
        String signature = base64UrlEncode(hmacData);
        // Add signature to JWT
        jwt += '.' + signature;
        return jwt;
    }
}