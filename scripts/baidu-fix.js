let body=$response.body||"";
body=body.replace(/baiduboxapp:\/\/[^"'\s<>]*/g,"#").replace(/baiduboxlite:\/\/[^"'\s<>]*/g,"#");
body=body.replace(/https?:\/\/(wakeup|boxer)\.baidu\.com[^"'\s<>]*/g,"#");
body=body.replace(/<meta[^>]*apple-itunes-app[^>]*>/gi,"");
body=body.replace(/<\/head>/i,'<style>.c-result:has(.c-gap-top-small){}</style></head>');
$done({body});
