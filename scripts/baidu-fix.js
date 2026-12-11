let body=$response.body||"";
body=body.replace(/baiduboxapp:\/\/[^"'\s<>]*/g,"#").replace(/baiduboxlite:\/\/[^"'\s<>]*/g,"#");
body=body.replace(/https?:\/\/(wakeup|boxer)\.baidu\.com[^"'\s<>]*/g,"#");
$done({body});
