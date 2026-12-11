let body=$response.body||"";
body=body.replace(/<meta[^>]*apple-itunes-app[^>]*>/gi,"");
body=body.replace(/<\/head>/i,'<style>[class*="smart-app"],[class*="app-banner"],[class*="open-app"],[class*="download-app"]{display:none!important}</style></head>');
$done({body});
