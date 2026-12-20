(function(){
  var REF='https://app.hub.xyz/r/PYXHUB';
  if(!window.fbq){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1175370731659408');fbq('track','PageView',{content_name:'hubcaptureapp.com.br'});}
  var FORM='https://docs.google.com/forms/d/e/1FAIpQLSdUW-ktESczCZYR6oP5p4VPbZijjlrRy8uKGnzSv4JOiO467w/formResponse';
  var st='width:100%;padding:12px;border:1px solid #ccc;border-radius:8px;box-sizing:border-box;font:inherit';
  var d=document.createElement('dialog');d.id='leadHub';
  d.style.cssText='max-width:420px;width:92%;border:none;border-radius:16px;padding:24px;font:inherit';
  d.innerHTML='<form id="leadHubForm"><h2 style="margin:0 0 6px">Cadastre-se</h2>'+
   '<p style="margin:0 0 14px">Ao se cadastrar com o código PYXHUB você receberá mentoria grátis de como começar e ampliar seus resultados!</p>'+
   '<label style="display:block;margin-bottom:10px">Nome<br><input name="entry.1855623859" required autocomplete="name" style="'+st+'"></label>'+
   '<label style="display:block;margin-bottom:14px">WhatsApp com DDD<br><input name="entry.1082285999" required type="tel" inputmode="tel" pattern="[0-9 ()+-]{10,}" autocomplete="tel" style="'+st+'"></label>'+
   '<input type="hidden" name="entry.1491235847" value="hubcaptureapp.com.br"><input type="hidden" name="entry.772255007" value="Sim">'+
   '<label style="display:block;margin-bottom:14px">Instagram (opcional)<br><input name="entry.1925523027" autocomplete="off" style="'+st+'"></label>'+
   '<button class="btn" type="submit" style="width:100%;font-size:1.1rem;padding:16px">Enviar e finalizar o cadastro</button>'+
   '<p style="margin:10px 0 0;font-size:.85rem;opacity:.75">Ao enviar, você autoriza o contato pelo WhatsApp.</p>'+
   '<button type="button" id="leadHubClose" style="margin-top:8px;background:none;border:none;text-decoration:underline;cursor:pointer;font:inherit">Fechar</button>'+
   '<p id="leadHubMsg" style="margin:8px 0 0"></p></form>';

  function corrigirValores(){
    var pares=[
      [/Modo Residencial \(Casa\) a partir de R\$\s*15\/h/gi,'Modo Residencial (Casa) até R$ 12,50/h'],
      [/Modo Profissional \(Trabalho\) até R\$\s*67,50\/h/gi,'Modo Profissional (Trabalho) até R$ 42,50/h'],
      [/R\$\s*67,50 é o teto da faixa\.?/gi,'O valor varia conforme a tarefa e as horas aprovadas.'],
      [/R\$\s*15\s*(?:a|-|–|—)\s*R?\$?\s*67,50(?:\s*por hora(?: aprovada)?)?/g,'até R$ 12,50/hora aprovada em casa e até R$ 42,50/hora aprovada no trabalho'],
      [/R\$\s*15\s*(?:a|-|–|—)\s*67,50/g,'até R$ 12,50/hora aprovada em casa e até R$ 42,50/hora aprovada no trabalho'],
      [/mais de R\$\s*1\.000\s*(?:\/|por\s*)m[eê]s/gi,'ganhos variáveis, sem valor mensal garantido'],
      [/pagamento semanal/gi,'saque via Pix após a aprovação'],
      [/pag[oa] semanalmente/gi,'saque via Pix após a aprovação'],
      [/semanalmente,? via Pix/gi,'via Pix após a aprovação']
    ];
    function troca(t){pares.forEach(function(x){t=t.replace(x[0],x[1]);});return t;}
    try{
      document.title=troca(document.title);
      document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[property="og:title"]').forEach(function(m){m.setAttribute('content',troca(m.getAttribute('content')||''));});
      var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
      while(n=w.nextNode()){var v=troca(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}
    }catch(x){}
  }
  function init(){
    corrigirValores();
    document.body.appendChild(d);
    if(!document.getElementById('igDirectFloat')){
      var ig=document.createElement('a');ig.id='igDirectFloat';ig.href='https://ig.me/m/laurahub.ia';ig.target='_blank';ig.rel='noopener';
      ig.setAttribute('aria-label','Direct no Instagram @laurahub.ia');
      ig.style.cssText='position:fixed;right:18px;bottom:18px;z-index:9998;display:flex;align-items:center;gap:10px;padding:14px 22px;border-radius:999px;background:#fff;color:#111;font:800 1.05rem system-ui,sans-serif;text-decoration:none;box-shadow:0 8px 28px rgba(214,41,118,.55);border:2px solid #d62976';
      ig.innerHTML='<svg viewBox="0 0 24 24" width="32" height="32" style="flex:0 0 auto;filter:drop-shadow(0 2px 6px rgba(214,41,118,.5))" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="igGradHub" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#feda75"/><stop offset="25%" stop-color="#fa7e1e"/><stop offset="50%" stop-color="#d62976"/><stop offset="75%" stop-color="#962fbf"/><stop offset="100%" stop-color="#4f5bd5"/></linearGradient></defs><path fill="url(#igGradHub)" d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.9A6.1 6.1 0 1 0 18.1 12 6.1 6.1 0 0 0 12 5.9zm0 10.1A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm7.8-10.4a1.4 1.4 0 1 1-2.9 0 1.4 1.4 0 0 1 2.9 0z"/></svg><span>Fale com a gente</span>';
      ig.addEventListener('click',function(){try{if(window.fbq)fbq('track','Contact',{content_name:'hubcaptureapp.com.br-instagram'});}catch(x){}});
      document.body.appendChild(ig);
    }
    document.getElementById('leadHubClose').onclick=function(){d.close();};
    document.getElementById('leadHubForm').addEventListener('submit',function(e){
      e.preventDefault();var f=e.target;
      try{if(window.gtag)gtag('event','conversion',{'send_to':'AW-18552622879/5rBGCL2xxcUdEJ-eyo5F'});if(window.fbq)fbq('track','Lead',{content_name:'hubcaptureapp.com.br-cadastro'});}catch(x){}
      try{fetch(FORM,{method:'POST',mode:'no-cors',keepalive:true,body:new FormData(f)});}catch(x){}
      document.getElementById('leadHubMsg').textContent='Pronto! Abrindo o cadastro da Hub...';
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
