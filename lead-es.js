(function(){
  var REF='https://app.hub.xyz/r/PYXHUB';
  if(!window.fbq){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1175370731659408');fbq('track','PageView',{content_name:'hubcaptureapp.com.br'});}
  var FORM='https://docs.google.com/forms/d/e/1FAIpQLSdUW-ktESczCZYR6oP5p4VPbZijjlrRy8uKGnzSv4JOiO467w/formResponse';
  var st='width:100%;padding:12px;border:1px solid #ccc;border-radius:8px;box-sizing:border-box;font:inherit';
  var d=document.createElement('dialog');d.id='leadHub';
  d.style.cssText='max-width:420px;width:92%;border:none;border-radius:16px;padding:24px;font:inherit';
  d.innerHTML='<form id="leadHubForm"><h2 style="margin:0 0 6px">Regístrate</h2>'+
   '<p style="margin:0 0 14px">¡Al registrarte con el código PYXHUB recibirás mentoría gratis sobre cómo empezar y mejorar tus resultados!</p>'+
   '<label style="display:block;margin-bottom:10px">Nombre<br><input name="entry.1855623859" required autocomplete="name" style="'+st+'"></label>'+
   '<label style="display:block;margin-bottom:14px">WhatsApp con código de país y de área<br><input name="entry.1082285999" required type="tel" inputmode="tel" pattern="[0-9 ()+-]{10,}" autocomplete="tel" style="'+st+'"></label>'+
   '<input type="hidden" name="entry.1491235847" value="hubcaptureapp.com.br"><input type="hidden" name="entry.772255007" value="Sim">'+
   '<label style="display:block;margin-bottom:14px">Instagram (opcional)<br><input name="entry.1925523027" autocomplete="off" style="'+st+'"></label>'+
   '<button class="btn" type="submit" style="width:100%;font-size:1.1rem;padding:16px">Enviar y terminar el registro</button>'+
   '<p style="margin:10px 0 0;font-size:.85rem;opacity:.75">Al enviar, autorizas que te contactemos por WhatsApp.</p>'+
   '<button type="button" id="leadHubClose" style="margin-top:8px;background:none;border:none;text-decoration:underline;cursor:pointer;font:inherit">Cerrar</button>'+
   '<p id="leadHubMsg" style="margin:8px 0 0"></p></form>';
  function init(){
    document.body.appendChild(d);
    if(!document.getElementById('igDirectFloat')){
      var ig=document.createElement('a');ig.id='igDirectFloat';ig.href='https://ig.me/m/laurahub.ia';ig.target='_blank';ig.rel='noopener';
      ig.setAttribute('aria-label','Direct de Instagram @laurahub.ia');
      ig.style.cssText='position:fixed;right:18px;bottom:18px;z-index:9998;display:flex;align-items:center;gap:8px;padding:12px 16px;border-radius:999px;background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);color:#fff;font:700 .92rem system-ui,sans-serif;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,.35)';
      ig.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2" xmlns="http://www.w3.org/2000/svg"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.15" fill="#fff" stroke="none"/></svg><span>Direct @laurahub.ia</span>';
      ig.addEventListener('click',function(){try{if(window.fbq)fbq('track','Contact',{content_name:'hubcaptureapp.com.br-instagram'});}catch(x){}});
      document.body.appendChild(ig);
    }
    document.getElementById('leadHubClose').onclick=function(){d.close();};
    document.getElementById('leadHubForm').addEventListener('submit',function(e){
      e.preventDefault();var f=e.target;
      try{if(window.gtag)gtag('event','conversion',{'send_to':'AW-18552622879/5rBGCL2xxcUdEJ-eyo5F'});if(window.fbq)fbq('track','Lead',{content_name:'hubcaptureapp.com.br-cadastro'});}catch(x){}
      try{fetch(FORM,{method:'POST',mode:'no-cors',keepalive:true,body:new FormData(f)});}catch(x){}
      document.getElementById('leadHubMsg').textContent='¡Listo! Abriendo el registro de Hub...';
      setTimeout(function(){window.location.href=REF;},600);
    });
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href*="app.hub.xyz"]');
      if(!a)return;e.preventDefault();d.showModal();
    });
    window.abrirCadastro=function(){d.showModal();};
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
