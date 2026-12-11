let body=$response.body||"";
body=body.replace(/baiduboxapp:\/\/[^"'\s<>]*/g,"#").replace(/baiduboxlite:\/\/[^"'\s<>]*/g,"#");
body=body.replace(/https?:\/\/(wakeup|boxer)\.baidu\.com[^"'\s<>]*/g,"#");
body=body.replace(/<meta[^>]*apple-itunes-app[^>]*>/gi,"");
let js="<script>setInterval(()=>{document.querySelectorAll('div,section').forEach(e=>{if(e.children.length<8&&/智能小程序|APP内打开|百度APP/.test(e.innerText||''))e.style.display='none'})},500)</script>";
body=body.replace(/<\/body>/i,js+"</body>");
$done({body});
