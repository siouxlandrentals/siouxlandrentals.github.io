// Sends the quote form to the business's Google Form (responses land in Nick's Google Sheet/inbox).
(function(){
  var FORM='https://docs.google.com/forms/d/e/1FAIpQLScQbae3zIdI1BcgBNGeNwFb7GVKcBFILx4h8iVgDU8I6obYpA/formResponse';
  document.querySelectorAll('form.qform').forEach(function(f){
    var t=function(k){return f.getAttribute('data-'+k)||'';};
    var err=f.querySelector('.err');
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var v=function(n){var el=f.elements[n];return el?String(el.value||'').trim():'';};
      var missing=['name','phone','addr'].filter(function(n){return !v(n);});
      if(missing.length){err.textContent=t('missing');f.elements[missing[0]].focus();return;}
      var digits=v('phone').replace(/\D/g,'');
      if(digits.length<10){err.textContent=t('badphone');f.elements.phone.focus();return;}
      var c=(f.querySelector('input[name=contact]:checked')||{}).value||'Text me';
      var need=v('need');
      var notes=['Contact preference: '+c,'Wants: '+need,'Page: '+location.pathname,t('extra')].filter(Boolean).join('\n')+(v('notes')?'\n\n'+v('notes'):'');
      var body=new URLSearchParams({'entry.2144702138':v('name'),'entry.1876488985':v('phone'),'entry.342281422':v('addr'),'entry.488610143':v('email'),'entry.409685676':notes});
      var btn=f.querySelector('button[type=submit]');var label=btn.textContent;
      btn.disabled=true;btn.textContent=t('sending');err.textContent='';
      fetch(FORM,{method:'POST',mode:'no-cors',body:body}).then(function(){
        var done=f.parentNode.querySelector('.done');
        done.querySelector('p').textContent=c==='Call me'?t('donecall'):t('donetext');
        f.hidden=true;done.hidden=false;done.focus();
      }).catch(function(){
        btn.disabled=false;btn.textContent=label;err.textContent=t('failed');
      });
    });
  });
  // Laundromat calculator
  var calc=document.getElementById('calc');
  if(calc){
    var upd=function(){
      var n=function(id){return Math.max(0,parseFloat(document.getElementById(id).value)||0);};
      var loads=n('c-loads'),cost=n('c-cost'),trips=n('c-trips'),trip=n('c-trip');
      var month=(loads*cost+trips*trip)*52/12;
      var hrs=n('c-hours')*trips*52/12;
      document.getElementById('c-out').textContent='$'+month.toFixed(0)+' a month';
      document.getElementById('c-hrs').textContent=hrs.toFixed(0)+' hours a month at the laundromat';
      var diff=month-75;
      document.getElementById('c-diff').textContent=diff>0?('That\u2019s about $'+diff.toFixed(0)+' a month more than renting a set for $75.'):('Renting a set is $75 a month, about $'+(-diff).toFixed(0)+' more, but you get those hours back and do laundry at home.');
    };
    calc.addEventListener('input',upd);upd();
  }
})();
