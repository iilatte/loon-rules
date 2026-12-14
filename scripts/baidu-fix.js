let body=$response.body||"";
let ct=(($response.headers||{})["Content-Type"]||($response.headers||{})["content-type"]||"");
if(!ct || !/text\/html/i.test(ct)){$done({});}
else{
let host=($request&&$request.url||"").replace(/^https?:\/\//,"").split("/")[0];
let inBaijiahao=/^baijiahao\.baidu\.com$/i.test(host);
body=body.replace(/baiduboxapp:\/\/[^"'\s<>]*/g,"#").replace(/baiduboxlite:\/\/[^"'\s<>]*/g,"#");
body=body.replace(/https?:\/\/(wakeup|boxer)\.baidu\.com[^"'\s<>]*/g,"#");
body=body.replace(/<meta[^>]*apple-itunes-app[^>]*>/gi,"");
let css=inBaijiahao?"":'<style>a[href*="baijiahao.baidu.com"]{display:none!important}</style>';
let hideWords=inBaijiahao?"智能小程序|APP内打开|百度APP":"智能小程序|APP内打开|百度APP|百家号|大家还在搜|相关搜索|百度热搜";
let js="<script>(function(){var re=new RegExp('"+hideWords+"');function h(){document.querySelectorAll('div,section,a').forEach(function(e){var t=e.innerText||'';if(t.length<60&&re.test(t))e.style.display='none'})}h();if(window.MutationObserver){var n=0;var ob=new MutationObserver(function(){if(++n>50){ob.disconnect();return}h()});ob.observe(document.documentElement,{childList:true,subtree:true});setTimeout(function(){ob.disconnect()},15000)}})()</script>";
if(/<\/head>/i.test(body)){body=body.replace(/<\/head>/i,css+"</head>")}else{body=css+body}
if(/<\/body>/i.test(body)){body=body.replace(/<\/body>/i,js+"</body>")}else{body=body+js}
$done({body});
}
