(function(){
  // ---------- tabelas empilhadas no celular ----------
  document.documentElement.classList.add('js');
  document.querySelectorAll('table.stack').forEach(function(t){
    var h=[].map.call(t.querySelectorAll('thead th'),function(x){return x.textContent;});
    t.querySelectorAll('tbody tr').forEach(function(tr){[].forEach.call(tr.children,function(c,i){c.setAttribute('data-label',h[i]||'');});});
  });

  // ---------- busca nos cartões ----------
  var q=document.getElementById('q'), lis=document.querySelectorAll('#cards li'), vazio=document.getElementById('semresultado');
  function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');}
  if(q){q.addEventListener('input',function(){
    var t=norm(q.value.trim()), n=0;
    lis.forEach(function(li){
      var txt=norm(li.textContent+' '+(li.getAttribute('data-k')||''));
      var ok=!t||txt.indexOf(t)>-1; li.hidden=!ok; if(ok)n++;
    });
    vazio.style.display=n?'none':'block';
  });}

  // ---------- calculadora ----------
  function parse(v){ if(!v) return null; var p=v.split('-'); return new Date(+p[0],+p[1]-1,+p[2]); }
  function addMonths(d,m){
    var t=new Date(d.getFullYear(),d.getMonth()+m,1);
    var ult=new Date(t.getFullYear(),t.getMonth()+1,0).getDate();
    return new Date(t.getFullYear(),t.getMonth(),Math.min(d.getDate(),ult));
  }
  function addDays(d,n){return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);}
  function fmt(d){
    var dd=('0'+d.getDate()).slice(-2), mm=('0'+(d.getMonth()+1)).slice(-2);
    var sem=['dom','seg','ter','qua','qui','sex','sáb'][d.getDay()];
    return dd+'/'+mm+'/'+d.getFullYear()+' ('+sem+')';
  }
  function hojeZero(){var h=new Date();return new Date(h.getFullYear(),h.getMonth(),h.getDate());}
  function situ(d){
    var dias=Math.round((d-hojeZero())/86400000);
    if(dias<0) return '<span class="st venc">já passou</span>';
    if(dias<=30) return '<span class="st breve">faltam '+dias+' dia'+(dias===1?'':'s')+'</span>';
    return '<span class="st ok">faltam '+dias+' dias</span>';
  }
  var f=document.getElementById('formCalc'), out=document.getElementById('resultado');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var mat=parse(document.getElementById('cMat').value);
    if(!mat||isNaN(mat)||mat.getFullYear()<2010){
      out.innerHTML='<p class="erro" role="alert">Informe uma data de matrícula válida.</p>'; return;
    }
    var lic=Math.max(0,parseInt(document.getElementById('cLic').value,10)||0);
    var pro=Math.max(0,parseInt(document.getElementById('cPro').value,10)||0);
    var dq=parse(document.getElementById('cDtQ').value), dd=parse(document.getElementById('cDtD').value);

    var pre=addMonths(mat,5);
    var qual=addMonths(mat,20+lic);
    var def=addMonths(mat,24+lic+pro);
    var min=addMonths(mat,12);
    var pedir=addDays(def,-60);

    var linhas=[
      ['Pré-qualificação','até',pre,'5 meses da matrícula (Art. 55)'],
      ['Qualificação','até',qual,'20 meses da matrícula'+(lic?' + '+lic+' de licença':'')+' (Art. 56)'],
      ['Pedir prorrogação ao Colegiado','até',pedir,'60 dias antes do prazo máximo da defesa (Art. 42)'],
      ['Defesa: prazo máximo','até',def,'24 meses'+(lic||pro?' + '+(lic+pro)+' de licença/prorrogação':'')+' (Art. 42)']
    ];
    var extra=[
      ['Defesa: a partir de',min,'duração mínima de 12 meses (Art. 41)']
    ];
    if(dq){ linhas.push(['Solicitar a banca da qualificação','até',addDays(dq,-15),'15 dias antes de '+fmt(dq)+' (Art. 58)']); }
    if(dd){
      linhas.push(['Requerer a defesa pelo SEI','até',addDays(dd,-30),'30 dias antes de '+fmt(dd)+' (Art. 68)']);
      linhas.push(['Entregar a versão final','até',addDays(dd,45),'45 dias depois de '+fmt(dd)+' (Art. 73)']);
    }
    var html='<div class="tab"><table><caption>Seus prazos (matrícula em '+fmt(mat)+')</caption><thead><tr><th scope="col">Etapa</th><th scope="col">Data</th><th scope="col">Situação hoje</th><th scope="col">Como foi calculado</th></tr></thead><tbody>';
    linhas.forEach(function(l){ html+='<tr><th scope="row">'+l[0]+'</th><td>'+l[1]+' <strong>'+fmt(l[2])+'</strong></td><td>'+situ(l[2])+'</td><td>'+l[3]+'</td></tr>'; });
    extra.forEach(function(l){ html+='<tr><th scope="row">'+l[0]+'</th><td><strong>'+fmt(l[1])+'</strong></td><td>'+(l[1]>hojeZero()?'<span class="st breve">ainda não</span>':'<span class="st ok">já pode</span>')+'</td><td>'+l[2]+'</td></tr>'; });
    html+='</tbody></table></div>';
    if(dd && dd>def){ html+='<div class="destaque"><p>A data pretendida para a defesa está <strong>depois do prazo máximo</strong>. Veja como <a href="#prorrogacao">pedir prorrogação</a>.</p></div>'; }
    if(dd && dd<min){ html+='<div class="destaque"><p>A data pretendida para a defesa é <strong>anterior à duração mínima</strong> de 12 meses (Art. 41).</p></div>'; }
    if(dq && dq>qual){ html+='<div class="destaque"><p>A data pretendida para a qualificação está <strong>depois do prazo</strong>. Procure o orientador e a Secretaria.</p></div>'; }
    out.innerHTML=html;
  });}
})();
