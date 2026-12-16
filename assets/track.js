/* Plausible conversion events for nexuslabspace.com */
(function(){
function ev(name,props){try{window.plausible&&window.plausible(name,props?{props:props}:undefined)}catch(e){}}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.href||'';
  if(a.dataset.track==='fractional'||/[?&]topic=fractional/.test(h)){ev('fractional_cta');}
  if(/calendly\.com/.test(h)){var d=a.closest('[data-k]');ev('book_click',{offer:(d&&d.dataset.k)||h.split('/').filter(Boolean).pop()});}
  else if(/payhip\.com/.test(h)){ev('product_click',{product:'Through the Lens'});}
  else if(/apps\.apple\.com/.test(h)){ev('product_click',{product:'App Store'});}
  else if(/[?&]launch=/.test(h)){var m=h.match(/[?&]launch=([^&#]+)/);ev('launch_list',{product:m?m[1]:'unknown'});}
},true);
document.addEventListener('submit',function(e){
  var f=e.target;if(!f||!/formspree\.io/.test(f.action||''))return;
  var c=document.querySelector('.ct-chip[aria-pressed="true"]');
  ev('contact_submit',{topic:c?c.dataset.k:'none'});
},true);
})();
