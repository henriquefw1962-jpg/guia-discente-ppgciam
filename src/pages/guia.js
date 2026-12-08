import { lerData, formataData, meiaNoite, diasEntre, calculaPrazos } from '../lib/prazos.js';
(function(){
  // ---------- tabelas empilhadas no celular ----------
  document.documentElement.classList.add('js');
  document.querySelectorAll('table.stack').forEach(function(t){
    var h=[].map.call(t.querySelectorAll('thead th'),function(x){return x.textContent;});
    t.querySelectorAll('tbody tr').forEach(function(tr){[].forEach.call(tr.children,function(c,i){c.setAttribute('data-label',h[i]||'');});});
  });

  // ---------- botão imprimir ----------
  var bi=document.querySelector('[data-imprimir]');
  if(bi)bi.addEventListener('click',function(){window.print();});

  // ---------- tabelas com rolagem lateral: permitir rolar pelo teclado ----------
  // Só as tabelas que realmente rolam (ex.: no celular) entram na ordem do Tab, com nome para leitor de tela.
  var tabs=document.querySelectorAll('.tab');
  function ajustaRolagem(){
    tabs.forEach(function(t){
      var rola=t.scrollWidth>t.clientWidth+1, cap=t.querySelector('caption');
      if(rola){t.setAttribute('tabindex','0');t.setAttribute('role','region');t.setAttribute('aria-label',(cap?cap.textContent:'Tabela')+' (role para o lado para ver tudo)');}
      else{t.removeAttribute('tabindex');t.removeAttribute('role');t.removeAttribute('aria-label');}
    });
  }
  ajustaRolagem();window.addEventListener('resize',ajustaRolagem);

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
  // As regras (meses, dias e artigos) vêm do conteúdo do guia (src/content/guia/calculadora.js), gravadas na página.
  var regras=JSON.parse(document.getElementById('guia-config').textContent);
  function hojeZero(){return meiaNoite(new Date());}
  function situ(d){
    var dias=diasEntre(d,hojeZero());
    if(dias<0) return '<span class="st venc">já passou</span>';
    if(dias<=30) return '<span class="st breve">faltam '+dias+' dia'+(dias===1?'':'s')+'</span>';
    return '<span class="st ok">faltam '+dias+' dias</span>';
  }
  var f=document.getElementById('formCalc'), out=document.getElementById('resultado');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var mat=lerData(document.getElementById('cMat').value);
    if(!mat||isNaN(mat)||mat.getFullYear()<2010){
      out.innerHTML='<p class="erro" role="alert">Informe uma data de matrícula válida.</p>'; return;
    }
    var lic=Math.max(0,parseInt(document.getElementById('cLic').value,10)||0);
    var pro=Math.max(0,parseInt(document.getElementById('cPro').value,10)||0);
    var r=calculaPrazos(regras,{matricula:mat,licencaMeses:lic,prorrogacaoMeses:pro,dataQualificacao:lerData(document.getElementById('cDtQ').value),dataDefesa:lerData(document.getElementById('cDtD').value)});
    var html='<div class="tab"><table><caption>Seus prazos (matrícula em '+formataData(mat)+')</caption><thead><tr><th scope="col">Etapa</th><th scope="col">Data</th><th scope="col">Situação hoje</th><th scope="col">Como foi calculado</th></tr></thead><tbody>';
    r.linhas.forEach(function(l){ html+='<tr><th scope="row">'+l.etapa+'</th><td>até <strong>'+formataData(l.data)+'</strong></td><td>'+situ(l.data)+'</td><td>'+l.como+'</td></tr>'; });
    r.aPartirDe.forEach(function(l){ html+='<tr><th scope="row">'+l.etapa+'</th><td><strong>'+formataData(l.data)+'</strong></td><td>'+(l.data>hojeZero()?'<span class="st breve">ainda não</span>':'<span class="st ok">já pode</span>')+'</td><td>'+l.como+'</td></tr>'; });
    html+='</tbody></table></div>';
    r.avisos.forEach(function(a){
      if(a.tipo==='defesaDepoisDoPrazo') html+='<div class="destaque"><p>A data pretendida para a defesa está <strong>depois do prazo máximo</strong>. Veja como <a href="#prorrogacao">pedir prorrogação</a>.</p></div>';
      if(a.tipo==='defesaAntesDoMinimo') html+='<div class="destaque"><p>A data pretendida para a defesa é <strong>anterior à duração mínima</strong> de '+a.meses+' meses ('+a.fonte+').</p></div>';
      if(a.tipo==='qualificacaoDepoisDoPrazo') html+='<div class="destaque"><p>A data pretendida para a qualificação está <strong>depois do prazo</strong>. Procure o orientador e a Secretaria.</p></div>';
    });
    out.innerHTML=html;
  });}
})();
