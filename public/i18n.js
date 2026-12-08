/* Salon dil katmanı: Türkçe arayüzü sözlükle İngilizceye çevirir. Her oyun window.I18N_EN = [[tr,en],...] tanımlar. */
(function(){
  var KEY='salon_lang', PAIRS=window.I18N_EN||[], RULES=window.I18N_RULES||[];
  var lang='tr'; try{lang=localStorage.getItem(KEY)||'tr'}catch(e){}
  var MAP=new Map(PAIRS), RX=null;
  function esc(x){return x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
  function build(){
    var ks=PAIRS.map(function(p){return p[0]}).filter(Boolean).sort(function(a,b){return b.length-a.length}).map(function(k){
      return (/^[\p{L}\d]/u.test(k)?'(?<![\\p{L}\\d])':'')+esc(k)+(/[\p{L}\d]$/u.test(k)?'(?![\\p{L}\\d])':'')});
    RX=ks.length?new RegExp(ks.join('|'),'gu'):null;
  }
  function T(s){
    if(lang!=='en'||!s||!/\p{L}/u.test(s))return s;
    if(RX===null&&PAIRS.length)build();
    var t=s;
    for(var i=0;i<RULES.length;i++)if(RULES[i][2]==='pre')t=t.replace(RULES[i][0],RULES[i][1]);
    if(RX)t=t.replace(RX,function(m){var v=MAP.get(m);return v==null?m:v});
    for(var j=0;j<RULES.length;j++)if(RULES[j][2]!=='pre')t=t.replace(RULES[j][0],RULES[j][1]);
    return t;
  }
  window.T=T;
  var ATTR=['title','placeholder','aria-label','alt'];
  function doText(n){
    if(n.__t!==undefined&&n.nodeValue===n.__t)return;
    n.__o=n.nodeValue; var v=T(n.__o); n.__t=v; if(v!==n.__o)n.nodeValue=v;
  }
  function doEl(el){
    for(var i=0;i<ATTR.length;i++){var a=ATTR[i]; if(!el.hasAttribute||!el.hasAttribute(a))continue; var cur=el.getAttribute(a), k='__a_'+a;
      if(el[k]&&el[k].t===cur)continue; var v=T(cur); el[k]={o:cur,t:v}; if(v!==cur)el.setAttribute(a,v)}
  }
  function walk(root){
    if(!root)return;
    if(root.nodeType===3){var p=root.parentNode; if(p&&/^(SCRIPT|STYLE)$/.test(p.nodeName))return; doText(root); return}
    if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;
    if(root.nodeType===1){if(/^(SCRIPT|STYLE)$/.test(root.nodeName))return; doEl(root)}
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,null),n;
    while((n=w.nextNode())){
      if(n.nodeType===1){if(/^(SCRIPT|STYLE)$/.test(n.nodeName))continue; doEl(n)}
      else{var pp=n.parentNode; if(pp&&/^(SCRIPT|STYLE)$/.test(pp.nodeName))continue; doText(n)}
    }
  }
  function restore(){
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,null),n;
    while((n=w.nextNode())){
      if(n.nodeType===3){if(n.__o!==undefined&&n.nodeValue===n.__t)n.nodeValue=n.__o; n.__t=undefined}
      else for(var i=0;i<ATTR.length;i++){var k='__a_'+ATTR[i]; if(n[k]){if(n.getAttribute(ATTR[i])===n[k].t)n.setAttribute(ATTR[i],n[k].o); n[k]=null}}
    }
  }
  var busy=false, mo=new MutationObserver(function(list){
    if(lang!=='en'||busy)return; busy=true;
    try{for(var i=0;i<list.length;i++){var m=list[i];
      if(m.type==='characterData')walk(m.target);
      else if(m.type==='attributes')doEl(m.target);
      else for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j]);}}finally{busy=false}
  });
  /* tuval yazıları */
  var C=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;
  if(C){['fillText','strokeText','measureText'].forEach(function(f){var o=C[f]; C[f]=function(s){var a=Array.prototype.slice.call(arguments); if(lang==='en'&&typeof s==='string')a[0]=T(s); return o.apply(this,a)}})}
  var origTitle=null;
  function apply(){
    document.documentElement.lang=lang;
    if(origTitle===null)origTitle=document.title;
    document.title=lang==='en'?T(origTitle):origTitle;
    if(lang==='en'){busy=true; try{walk(document.body)}finally{busy=false}}
    else restore();
    var b=document.getElementById('langBtn'); if(b){b.textContent=lang==='en'?'TR':'EN'; b.setAttribute('aria-label',lang==='en'?'Türkçe':'English')}
  }
  window.setLang=function(l){lang=l; try{localStorage.setItem(KEY,l)}catch(e){} apply(); try{window.dispatchEvent(new CustomEvent('langchange',{detail:l}))}catch(e){}};
  window.getLang=function(){return lang};
  function init(){
    if(!window.I18N_NOBTN){
      var b=document.createElement('button'); b.id='langBtn'; b.type='button';
      b.style.cssText='position:fixed;z-index:99999;left:10px;bottom:10px;min-width:44px;height:36px;padding:0 10px;border-radius:18px;border:1px solid rgba(128,128,128,.5);background:rgba(20,24,28,.82);color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer';
      if(window.I18N_BTNPOS)b.style.cssText+=';'+window.I18N_BTNPOS;
      b.onclick=function(){window.setLang(lang==='en'?'tr':'en')};
      document.body.appendChild(b);
    }
    mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR});
    apply();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init); else init();
})();
