let body=$response.body||"";
body=body.replace(/baiduboxapp:\/\/[^"'\s<>]*/g,"#").replace(/baiduboxlite:\/\/[^"'\s<>]*/g,"#");
body=body.replace(/https?:\/\/(wakeup|boxer)\.baidu\.com[^"'\s<>]*/g,"#");
body=body.replace(/<meta[^>]*apple-itunes-app[^>]*>/gi,"");
let css='<style>a[href*="baijiahao"]{display:none!important}</style>';
let js="<script>function h(){document.querySelectorAll('div,section,a').forEach(e=>{let t=e.innerText||'';if(t.length<60&&/智能小程序|APP内打开|百度APP|百家号|大家还在搜|相关搜索|百度热搜/.test(t))e.style.display='none'})}h();setInterval(h,300)</script>";
body=body.replace(/<\/head>/i,css+"</head>").replace(/<\/body>/i,js+"</body>");
$done({body});
