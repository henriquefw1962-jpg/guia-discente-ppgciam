import { carregaPdfLib } from '../lib/pdflib.js';
let PL = null;
async function usaPdfLib() { if (!PL) PL = await carregaPdfLib(); }
import { LOGO_P_B64, LOGO_U_B64 } from '../generators/logos.js';
(function(){
"use strict";
var LOGO_P=LOGO_P_B64, LOGO_U=LOGO_U_B64;

var $=function(id){return document.getElementById(id);};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}

/* ================== REGRAS (IN 02/2018 – Mestrado; IN 01/2018 – Doutorado) ================== */
var QM={A1:4,A2:4,A3:3,A4:3,B1:3,B2:2,B3:1,B4:1};
/* A3 e A4 NÃO constam da IN do Mestrado: regra supletiva (mesmo valor do B1, estrato imediatamente inferior). O Doutorado fixa só o piso (B2), logo A1 a B2 valem igual. */
var QD={A1:3,A2:3,A3:3,A4:3,B1:3,B2:3};
var SUP={A3:1,A4:1};
var DOCS={
  ouvinte:[["Relatório assinado pelo presidente da banca"]],
  docencia_estagio:[["Requerimento de estágio de docência (início)"],["Plano de estágio de docência"],["Relatório do estágio de docência (final)"]],
  docencia_decl:[["Declaração com a disciplina e a carga horária (30 h)"]],
  artigo_M:[["Artigo publicado ou carta de aceite"]],
  artigo_D:[["Artigo publicado"]],
  evento:[["Comprovante de participação"],["Trabalho apresentado"]],
  estagio:[["Plano de estágio aprovado"],["Relatório final do estágio"]],
  org:[["Plano aprovado"],["Relatório final"]],
  aval:[["Comprovante da atuação como avaliador"]],
  ext:[["Plano aprovado"],["Relatório final"]],
  tcc:[["Comprovante da participação na banca"]],
  orient:[["Comprovante da orientação"]]
};
var TT={
  ouvinte:{nome:"Ouvinte em banca de defesa (mestrado ou doutorado)",niv:"MD",obr:"MD",desc:"Banca assistida (discente, título do trabalho e instituição)",dt:"Data da banca",extra:["qtd"],
    regra:{M:"1 crédito a cada 3 participações. Sem limite de créditos. Obrigatória.",D:"1 crédito a cada 3 participações. Máximo de 1 crédito. Obrigatória."}},
  docencia:{nome:"Estágio de docência (ministrar disciplina na graduação)",niv:"MD",obr:"MD",desc:"Disciplina, curso de graduação e instituição",dt:"Data de conclusão",extra:["mod","horas30"],
    regra:{M:"1 crédito por estágio de, no mínimo, 30 horas, feito depois do ingresso. Até 2 créditos no total, sem acumular. Obrigatória.",D:"1 crédito por estágio de, no mínimo, 30 horas, feito depois do ingresso. Até 2 créditos no total, sem acumular. Obrigatória."}},
  artigo:{nome:"Artigo publicado em periódico",niv:"MD",obr:"D",desc:"Título do artigo",dt:"Data de publicação",extra:["periodico","qualis","sit"],
    regra:{M:"Publicado ou aceito (no prelo), na área de Medicina Veterinária, Qualis/Capes: A1 ou A2 = 4 créditos; B1 = 3; B2 = 2; B3 ou B4 = 1. A IN não prevê A3 e A4: aplicamos 3 créditos (o mesmo valor do B1, estrato imediatamente inferior), como regra supletiva sujeita à apreciação do Colegiado. Por artigo, sem limite. Optativa.",D:"Periódico com nível mínimo B2 (A1, A2, A3, A4, B1 ou B2), preferencialmente na área de Medicina Veterinária, com data de publicação posterior ao ingresso: 3 créditos por artigo, qualquer que seja o estrato. É obrigatório publicar pelo menos 1 artigo. Obrigatória."}},
  evento:{nome:"Apresentação de trabalho ou palestra em evento",niv:"MD",obr:"",desc:"Evento e trabalho apresentado",dt:"Data do evento",extra:[],
    regra:{M:"1 crédito por evento, com trabalho resultante de estudos feitos durante o curso. Sem limite. Optativa.",D:"1 crédito por evento, com trabalho resultante de estudos feitos durante o curso. Até 2 créditos no total. Optativa."}},
  estagio:{nome:"Estágio em instituição pública ou privada",niv:"MD",obr:"",desc:"Instituição e objetivo do estágio",dt:"Data de término",extra:[],
    regra:{M:"Até 2 créditos por estágio, sem acumular (conta no máximo 2 no total), mediante plano aprovado e relatório final. Optativa.",D:"Até 1 crédito por estágio, sem acumular (conta no máximo 1 no total), mediante plano aprovado e relatório final. Optativa."}},
  org:{nome:"Organização de evento científico ou de extensão",niv:"MD",obr:"",desc:"Evento organizado e sua função na organização",dt:"Data do evento",extra:[],
    regra:{M:"1 crédito por evento, mediante plano aprovado e relatório final. Sem limite. Optativa.",D:"1 crédito por participação, mediante plano aprovado e relatório final. Até 2 créditos no total. Optativa."}},
  aval:{nome:"Avaliador de trabalhos (oral ou banner) em evento",niv:"MD",obr:"",desc:"Evento e instituição de educação",dt:"Data do evento",extra:[],
    regra:{M:"1 crédito, no máximo. Optativa.",D:"1 crédito por participação. Até 2 créditos no total. Optativa."}},
  ext:{nome:"Projeto de extensão (mínimo de 60 horas por semestre)",niv:"M",obr:"",desc:"Projeto de extensão e semestre",dt:"Data de término do semestre",extra:["horas60"],
    regra:{M:"1 crédito por semestre, com no mínimo 60 horas por semestre, por solicitação do orientador (docente do Programa). Até 2 créditos. Mediante plano aprovado e relatório final. Optativa."}},
  tcc:{nome:"Participação em banca de TCC (graduação)",niv:"D",obr:"",desc:"Banca de TCC (discente, curso e instituição)",dt:"Data da banca",extra:[],
    regra:{D:"1 crédito por participação. Até 2 créditos no total. Optativa."}},
  orient:{nome:"Orientação de TCC (graduação)",niv:"D",obr:"",desc:"TCC orientado (discente, curso e instituição)",dt:"Data da defesa ou conclusão",extra:[],
    regra:{D:"2 créditos por orientação. Conta apenas 1 orientação. Optativa."}}
};
var ORDEM=["ouvinte","docencia","artigo","evento","estagio","org","aval","ext","tcc","orient"];
function tiposDe(n){return ORDEM.filter(function(k){return TT[k].niv.indexOf(n)>-1;});}
function ehObr(k,n){return TT[k].obr.indexOf(n)>-1;}
function docsDe(a,n){
  if(a.tipo==="docencia")return DOCS[a.mod==="decl"?"docencia_decl":"docencia_estagio"];
  if(a.tipo==="artigo")return DOCS["artigo_"+n];
  return DOCS[a.tipo]||[];
}
function qualisOpts(n){return n==="M"?["A1","A2","A3","A4","B1","B2","B3","B4","Outro"]:["A1","A2","A3","A4","B1","B2","Outro"];}
function cr(n){return n+(n===1?" crédito":" créditos");}
function metaCred(n){return n==="M"?6:8;}

var st={nivel:null,acts:[],seq:1,gerou:false,url:null};
var ed=null; /* edição em curso no diálogo */

/* ================== datas ================== */
function hojeISO(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function parseData(s){s=(s||"").trim();var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);if(!m)return null;var a=+m[1],me=+m[2],d=+m[3],t=Date.UTC(a,me-1,d),c=new Date(t);if(c.getUTCFullYear()!==a||c.getUTCMonth()!==me-1||c.getUTCDate()!==d)return null;return{a:a,m:me,d:d,t:t};}
function fmtBR(p){return String(p.d).padStart(2,"0")+"/"+String(p.m).padStart(2,"0")+"/"+p.a;}
var MESES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
function fmtExt(p){return p.d+" de "+MESES[p.m-1]+" de "+p.a;}
function fmtTam(b){return b>=1048576?(b/1048576).toFixed(1).replace(".",",")+" MB":Math.max(1,Math.round(b/1024))+" KB";}

/* ================== cálculo de créditos ================== */
function valida(a){return a.files.length>0;}
function calcular(n,acts){
  var rows=[],total=0,by=function(k){return acts.filter(function(a){return a.tipo===k&&valida(a);});};
  var tipos=tiposDe(n);
  tipos.forEach(function(k){
    var L=by(k),todas=acts.filter(function(a){return a.tipo===k;}),qt=0,cred=0,cap="",unid="",nota="";
    if(k==="ouvinte"){qt=L.reduce(function(s,a){return s+(+a.qtd||1);},0);cred=Math.floor(qt/3);unid="participação(ões)";cap=n==="D"?"máx. 1":"sem limite";if(n==="D")cred=Math.min(1,cred);}
    else if(k==="docencia"){var ok=L.filter(function(a){return(+a.horas||0)>=30;});qt=ok.length;cred=Math.min(2,qt);unid="estágio(s)";cap="máx. 2";}
    else if(k==="artigo"){unid="artigo(s)";cap="sem limite";L.forEach(function(a){var tab=n==="M"?QM:QD,c=tab[a.qualis]||0;
        if(n==="D"){var ing=parseData($("ingresso").value),dd=parseData(a.data);if(ing&&dd&&dd.t<=ing.t)c=0;}
        if(c>0)qt++;cred+=c;});}
    else if(k==="evento"){qt=L.length;cred=n==="D"?Math.min(2,qt):qt;unid="evento(s)";cap=n==="D"?"máx. 2":"sem limite";}
    else if(k==="estagio"){qt=L.length;cred=qt>0?(n==="M"?2:1):0;unid="estágio(s)";cap=n==="M"?"máx. 2 no total":"máx. 1 no total";}
    else if(k==="org"){qt=L.length;cred=n==="D"?Math.min(2,qt):qt;unid="evento(s)";cap=n==="D"?"máx. 2":"sem limite";}
    else if(k==="aval"){qt=L.length;cred=Math.min(n==="D"?2:1,qt);unid="participação(ões)";cap=n==="D"?"máx. 2":"máx. 1";}
    else if(k==="ext"){var ok2=L.filter(function(a){return(+a.horas||0)>=60;});qt=ok2.length;cred=Math.min(2,qt);unid="semestre(s)";cap="máx. 2";}
    else if(k==="tcc"){qt=L.length;cred=Math.min(2,qt);unid="banca(s)";cap="máx. 2";}
    else if(k==="orient"){qt=L.length;cred=qt>0?2:0;unid="orientação(ões)";cap="só 1 orientação";}
    rows.push({k:k,n:todas.length,qt:qt,unid:unid,cred:cred,cap:cap,obr:ehObr(k,n)});
    total+=cred;
  });
  return{rows:rows,total:total,meta:metaCred(n)};
}

/* ================== conferência ================== */
function conferir(){
  var n=st.nivel;if(!n)return;
  var C=calcular(n,st.acts),av=[];
  var hoje=parseData(hojeISO()),ing=parseData($("ingresso").value);
  /* resumo */
  var h="<table class='res'><thead><tr><th>Atividade</th><th class='n hm'>Cadastradas</th><th class='n'>Contam</th><th class='n'>Créditos</th><th>Limite</th></tr></thead><tbody>";
  C.rows.forEach(function(r){
    if(!r.obr&&r.n===0)return;
    h+="<tr><td>"+esc(TT[r.k].nome)+(r.obr?" <span class='tag o'>obrigatória</span>":"")+"</td><td class='n hm'>"+r.n+"</td><td class='n'>"+r.qt+"</td><td class='n'><b>"+r.cred+"</b></td><td>"+esc(r.cap)+"</td></tr>";
  });
  h+="<tr class='tot'><td>Total de créditos que o conjunto soma</td><td class='hm'></td><td></td><td class='n'>"+C.total+"</td><td>meta: "+C.meta+"</td></tr></tbody></table>";
  var pct=Math.min(100,Math.round(C.total/C.meta*100));
  h+="<div class='barra' aria-hidden='true'><i style='width:"+pct+"%'></i></div>";
  $("resumoCred").innerHTML="<div class='resw'>"+h.replace(/<div class=.barra.*$/,"")+"</div>"+(h.match(/<div class=.barra.*$/)||[""])[0];
  var A=function(t,x){av.push({t:t,x:x});};
  /* obrigatórias */
  C.rows.forEach(function(r){
    if(!r.obr)return;
    if(r.k==="ouvinte"){if(r.cred<1){A("warn","Falta o tipo obrigatório “Ouvinte em banca”: são necessárias 3 participações para 1 crédito"+(r.qt?" (você tem "+r.qt+")":"")+".");}else A("ok","Ouvinte em banca: obrigatória atendida ("+r.qt+" participações).");}
    else if(r.k==="docencia"){if(r.cred<1)A("warn","Falta o tipo obrigatório “Estágio de docência” (ou declaração de quem ministra disciplina na graduação), com comprovante e no mínimo 30 horas.");else A("ok","Estágio de docência: obrigatória atendida.");}
    else if(r.k==="artigo"){if(r.cred<1)A("warn","Falta o tipo obrigatório “Artigo”: é preciso publicar pelo menos 1 artigo com Qualis mínimo B2, publicado depois do ingresso.");else A("ok","Artigo publicado: obrigatória atendida.");}
  });
  if(C.total>=C.meta)A("ok","O conjunto soma "+cr(C.total)+", atingindo a meta de "+C.meta+".");
  else A("warn","O conjunto soma "+cr(C.total)+" e a meta é de "+C.meta+". Falta"+(C.meta-C.total>1?"m ":" ")+(C.meta-C.total)+".");
  /* por atividade */
  st.acts.forEach(function(a,i){
    var nm="Atividade "+(i+1)+" ("+TT[a.tipo].nome+")";
    if(!valida(a))A("warn",nm+": sem comprovante anexado. Ela não conta nos créditos.");
    else{
      docsDe(a,n).forEach(function(d){if(!a.files.some(function(f){return f.role===d[0];}))A("warn",nm+": falta anexar “"+d[0]+"”.");});
    }
    var dd=parseData(a.data);
    if(!dd)A("warn",nm+": informe a data.");
    else{
      if(ing&&dd.t<ing.t)A("warn",nm+": a data ("+fmtBR(dd)+") é anterior ao ingresso ("+fmtBR(ing)+"). A norma exige atividades feitas durante o curso.");
      if(hoje&&dd.t>hoje.t)A("info",nm+": a data é futura ("+fmtBR(dd)+"). Só conte atividades já concluídas.");
    }
    if(a.tipo==="docencia"&&(+a.horas||0)<30)A("warn",nm+": a carga horária mínima é de 30 horas.");
    if(a.tipo==="ext"&&(+a.horas||0)<60)A("warn",nm+": o mínimo é de 60 horas por semestre.");
    if(a.tipo==="artigo"){
      var tab=n==="M"?QM:QD;
      if(!tab[a.qualis])A("warn",nm+": o Qualis informado "+(n==="D"?"está abaixo do mínimo B2 ou não consta da lista":"não está previsto na norma")+". Não gera créditos aqui; o Colegiado decidirá.");
      else if(n==="M"&&SUP[a.qualis])A("info",nm+": a IN do Mestrado não prevê Qualis "+a.qualis+". Foram contados 3 créditos (mesmo valor do B1) como regra supletiva; a decisão final é do Colegiado.");
    }
  });
  /* limites excedidos */
  C.rows.forEach(function(r){
    if(r.k==="docencia"&&r.qt>2)A("info","Estágio de docência: foram cadastrados "+r.qt+", mas contam no máximo 2 créditos.");
    if(r.k==="orient"&&r.qt>1)A("info","Orientação de TCC: conta apenas 1 orientação.");
    if(r.k==="ouvinte"&&n==="D"&&Math.floor(r.qt/3)>1)A("info","Ouvinte em banca: no doutorado contam no máximo 1 crédito.");
  });
  var hh=av.map(function(o){var ic=o.t==="ok"?"✓":(o.t==="warn"?"!":"i");return "<li class='"+o.t+"'><span class='ic' aria-hidden='true'>"+ic+"</span><span>"+esc(o.x)+"</span></li>";}).join("");
  $("avisos").innerHTML=hh;
}

/* ================== lista de atividades ================== */
function descCurta(a){var d=parseData(a.data);return (a.desc||"(sem descrição)")+(d?" · "+fmtBR(d):"");}
function renderLista(){
  var h="";
  st.acts.forEach(function(a,i){
    var T=TT[a.tipo],obr=ehObr(a.tipo,st.nivel);
    h+="<li class='ativ' data-i='"+i+"'><div class='topo'><div class='tt'><b>"+(i+1)+". "+esc(T.nome)+"</b><span class='tag "+(obr?"o":"p")+"'>"+(obr?"obrigatória":"optativa")+"</span><small>"+esc(descCurta(a))+"</small></div>"+
      "<div class='bt' style='display:flex;gap:6px;flex-wrap:wrap'>"+
      "<button type='button' class='btn mini' data-a='up' "+(i===0?"disabled":"")+" aria-label='Mover para cima'>↑</button>"+
      "<button type='button' class='btn mini' data-a='down' "+(i===st.acts.length-1?"disabled":"")+" aria-label='Mover para baixo'>↓</button>"+
      "<button type='button' class='btn mini' data-a='edit'>Editar</button>"+
      "<button type='button' class='btn mini perigo' data-a='del'>Remover</button></div></div>";
    if(a.files.length){h+="<ul class='arqs'>"+a.files.map(function(f){return "<li>"+esc(f.role)+" — "+esc(f.name)+" <small>("+(f.kind==="pdf"?f.pages+" pág.":"imagem")+", "+fmtTam(f.size)+")</small></li>";}).join("")+"</ul>";}
    else h+="<div class='semarq'>Sem comprovante anexado</div>";
    h+="</li>";
  });
  $("lista").innerHTML=h;
  $("listaVazia").style.display=st.acts.length?"none":"block";
  conferir();
}

/* ================== diálogo ================== */
function novoAct(tipo){return{id:st.seq++,tipo:tipo,desc:"",data:"",qtd:1,mod:"estagio",horas:"",periodico:"",qualis:"B2",sit:"pub",files:[]};}
function clonaAct(a){var c=JSON.parse(JSON.stringify(Object.assign({},a,{files:[]})));c.files=a.files.map(function(f){return Object.assign({},f);});return c;}
function abrirDlg(a,novo){
  ed={a:novo?a:clonaAct(a),novo:novo};
  var sel=$("dTipo");sel.innerHTML=tiposDe(st.nivel).map(function(k){return "<option value='"+k+"'>"+esc(TT[k].nome+(ehObr(k,st.nivel)?" (obrigatória)":""))+"</option>";}).join("");
  sel.value=ed.a.tipo;
  $("dMsg").textContent="";
  desenhaCampos();desenhaArqs();
  document.querySelectorAll("#dlg .inv").forEach(function(e){e.classList.remove("inv");});
  $("dlg").showModal();
}
function desenhaCampos(){
  var a=ed.a,T=TT[a.tipo],n=st.nivel;
  var rg=$("dRegra");rg.hidden=false;
  rg.innerHTML="<p><b>Regra:</b> "+esc(T.regra[n])+"</p><p><b>O que apresentar:</b> "+esc(docsDe(a,n).map(function(d){return d[0];}).join("; "))+".</p>";
  var h="<div class='campo'><label for='fDesc'>"+esc(T.desc)+"</label><input type='text' id='fDesc' value='"+esc(a.desc)+"'><div class='err'>Preencha este campo.</div></div>";
  h+="<div class='grid2'><div class='campo'><label for='fData'>"+esc(T.dt)+"</label><input type='date' id='fData' value='"+esc(a.data)+"'><div class='err'>Informe uma data válida.</div></div>";
  var ex="";
  if(T.extra.indexOf("qtd")>-1)ex+="<div class='campo'><label for='fQtd'>Quantas bancas estes comprovantes cobrem?</label><input type='number' id='fQtd' min='1' max='99' value='"+esc(a.qtd)+"'><span class='dica'>Se cada banca tem o seu relatório, cadastre uma atividade por banca e deixe 1.</span></div>";
  if(T.extra.indexOf("mod")>-1)ex+="<div class='campo'><label for='fMod'>Como foi feito</label><select id='fMod'><option value='estagio'"+(a.mod==="estagio"?" selected":"")+">Estágio de docência (requerimento, plano e relatório)</option><option value='decl'"+(a.mod==="decl"?" selected":"")+">Ministrei disciplina na graduação (declaração)</option></select></div>";
  if(T.extra.indexOf("horas30")>-1)ex+="<div class='campo'><label for='fHoras'>Carga horária (horas)</label><input type='number' id='fHoras' min='0' max='999' value='"+esc(a.horas)+"'><span class='dica'>Mínimo de 30 horas.</span><div class='err'>Informe a carga horária.</div></div>";
  if(T.extra.indexOf("horas60")>-1)ex+="<div class='campo'><label for='fHoras'>Carga horária no semestre (horas)</label><input type='number' id='fHoras' min='0' max='999' value='"+esc(a.horas)+"'><span class='dica'>Mínimo de 60 horas por semestre.</span><div class='err'>Informe a carga horária.</div></div>";
  if(T.extra.indexOf("periodico")>-1)ex+="<div class='campo'><label for='fPer'>Periódico</label><input type='text' id='fPer' value='"+esc(a.periodico)+"'></div>";
  if(T.extra.indexOf("qualis")>-1)ex+="<div class='campo'><label for='fQualis'>Qualis/Capes do periódico (Medicina Veterinária)</label><select id='fQualis'>"+qualisOpts(n).map(function(q){return "<option value='"+q+"'"+(a.qualis===q?" selected":"")+">"+(q==="Outro"?"Outro ou não listado":q)+"</option>";}).join("")+"</select></div>";
  if(T.extra.indexOf("sit")>-1&&n==="M")ex+="<div class='campo'><label for='fSit'>Situação</label><select id='fSit'><option value='pub'"+(a.sit==="pub"?" selected":"")+">Publicado</option><option value='ace'"+(a.sit==="ace"?" selected":"")+">Aceito (no prelo)</option></select></div>";
  h+=ex.length?ex:"<div></div>";
  h+="</div>";
  $("dCampos").innerHTML=h;
}
function lerCampos(){
  var a=ed.a,g=function(id){var e=$(id);return e?e.value:null;};
  if(g("fDesc")!==null)a.desc=g("fDesc").trim();
  if(g("fData")!==null)a.data=g("fData");
  if(g("fQtd")!==null)a.qtd=Math.max(1,parseInt(g("fQtd"),10)||1);
  if(g("fMod")!==null)a.mod=g("fMod");
  if(g("fHoras")!==null)a.horas=g("fHoras");
  if(g("fPer")!==null)a.periodico=g("fPer").trim();
  if(g("fQualis")!==null)a.qualis=g("fQualis");
  if(g("fSit")!==null)a.sit=g("fSit");
}
function ajustaRoles(){
  var ds=docsDe(ed.a,st.nivel).map(function(d){return d[0];});
  ed.a.files.forEach(function(f){if(ds.indexOf(f.role)<0&&f.role!=="Outro documento")f.role=ds[0]||"Outro documento";});
}
function desenhaArqs(){
  var ds=docsDe(ed.a,st.nivel).map(function(d){return d[0];}).concat(["Outro documento"]);
  var h="";
  ed.a.files.forEach(function(f,i){
    h+="<li data-j='"+i+"'><div class='l1'><span class='nm'>"+esc(f.name)+"</span><span class='bt'><button type='button' class='btn mini' data-f='up' "+(i===0?"disabled":"")+" aria-label='Mover para cima'>↑</button><button type='button' class='btn mini' data-f='down' "+(i===ed.a.files.length-1?"disabled":"")+" aria-label='Mover para baixo'>↓</button><button type='button' class='btn mini perigo' data-f='del'>Remover</button></span></div>"+
      "<small>"+(f.kind==="pdf"?f.pages+" página(s)":"imagem (1 página)")+" · "+fmtTam(f.size)+"</small><br>"+
      "<label class='sr' for='r"+i+"' style='font-size:.85rem;margin-top:4px'>Que documento é este?</label><select id='r"+i+"' data-f='role'>"+ds.map(function(d){return "<option"+(d===f.role?" selected":"")+">"+esc(d)+"</option>";}).join("")+"</select></li>";
  });
  $("dArqs").innerHTML=h;
}
function ehPdf(f){return /\.pdf$/i.test(f.name)||f.type==="application/pdf";}
function ehImg(f){return /^image\//.test(f.type)||/\.(jpe?g|png|gif|bmp|webp)$/i.test(f.name);}
async function lerPdf(file){
  await usaPdfLib();
  var buf=await file.arrayBuffer();
  var doc=await PL.PDFDocument.load(buf,{updateMetadata:false});
  return doc.getPageCount();
}
async function validaImg(file){
  var bm=await createImageBitmap(file);bm.close&&bm.close();
}
async function anexar(files){
  var msg=[],ds=docsDe(ed.a,st.nivel).map(function(d){return d[0];});
  $("dMsg").textContent="Lendo os arquivos…";
  for(var i=0;i<files.length;i++){
    var f=files[i];
    try{
      var rec={id:st.seq++,file:f,name:f.name,size:f.size};
      if(ehPdf(f)){rec.kind="pdf";rec.pages=await lerPdf(f);}
      else if(ehImg(f)){rec.kind="img";rec.pages=1;await validaImg(f);}
      else throw new Error("formato não aceito (envie PDF, JPG ou PNG)");
      var usados=ed.a.files.map(function(x){return x.role;});
      var livre=ds.filter(function(d){return usados.indexOf(d)<0;})[0];
      rec.role=livre||"Outro documento";
      ed.a.files.push(rec);
    }catch(e){
      var m=String(e&&e.message||e);
      if(/encrypt/i.test(m))m="PDF protegido por senha. Abra-o e salve uma cópia sem proteção (Imprimir > Salvar como PDF)";
      else if(/Failed to parse|Invalid|No PDF header|trailer|Expected/i.test(m)&&ehPdf(f))m="o PDF parece estar danificado ou em formato não suportado. Tente abri-lo e salvá-lo de novo como PDF";
      else if(ehImg(f)&&!/formato/.test(m))m="não foi possível ler a imagem (HEIC não é aceito; converta para JPG ou PNG)";
      msg.push("“"+f.name+"”: "+m+".");
    }
  }
  $("dMsg").innerHTML=msg.map(esc).join("<br>");
  desenhaArqs();
}
$("dAnexar").addEventListener("click",function(){$("dFile").value="";$("dFile").click();});
$("dFile").addEventListener("change",function(){if(this.files&&this.files.length)anexar(Array.prototype.slice.call(this.files));});
$("dTipo").addEventListener("change",function(){lerCampos();ed.a.tipo=this.value;if(ed.a.tipo!=="artigo")ed.a.qualis="B2";ajustaRoles();desenhaCampos();desenhaArqs();});
$("dCampos").addEventListener("change",function(ev){if(ev.target.id==="fMod"){lerCampos();ajustaRoles();desenhaCampos();desenhaArqs();}});
$("dArqs").addEventListener("click",function(ev){
  var b=ev.target.closest("button");if(!b)return;var li=b.closest("li"),j=+li.getAttribute("data-j"),A=ed.a.files,k=b.getAttribute("data-f");
  if(k==="del")A.splice(j,1);else if(k==="up"&&j>0){var t=A[j];A[j]=A[j-1];A[j-1]=t;}else if(k==="down"&&j<A.length-1){var t2=A[j];A[j]=A[j+1];A[j+1]=t2;}
  desenhaArqs();
});
$("dArqs").addEventListener("change",function(ev){var s=ev.target;if(s.getAttribute("data-f")==="role"){var j=+s.closest("li").getAttribute("data-j");ed.a.files[j].role=s.value;}});
$("dCancel").addEventListener("click",function(){$("dlg").close();ed=null;});
$("dSalvar").addEventListener("click",function(){
  lerCampos();var a=ed.a,ok=true,T=TT[a.tipo];
  var d=$("fDesc");if(!a.desc){d.classList.add("inv");ok=false;}else d.classList.remove("inv");
  var dt=$("fData");if(!parseData(a.data)){dt.classList.add("inv");ok=false;}else dt.classList.remove("inv");
  var h=$("fHoras");if(h&&(!(+a.horas>0))){h.classList.add("inv");ok=false;}else if(h)h.classList.remove("inv");
  if(!ok){var p=document.querySelector("#dlg .inv");if(p){p.scrollIntoView({block:"center"});p.focus();}return;}
  if(ed.novo)st.acts.push(a);else{var i=st.acts.findIndex(function(x){return x.id===a.id;});if(i>-1)st.acts[i]=a;}
  $("dlg").close();ed=null;renderLista();
});
$("dlg").addEventListener("cancel",function(ev){if(ev.target===$("dlg"))ed=null;});

/* lista: ações */
$("lista").addEventListener("click",function(ev){
  var b=ev.target.closest("button");if(!b)return;var li=b.closest("li"),i=+li.getAttribute("data-i"),k=b.getAttribute("data-a");
  if(k==="edit")abrirDlg(st.acts[i],false);
  else if(k==="del"){if(confirm("Remover esta atividade e os arquivos anexados a ela?")){st.acts.splice(i,1);renderLista();}}
  else if(k==="up"&&i>0){var t=st.acts[i];st.acts[i]=st.acts[i-1];st.acts[i-1]=t;renderLista();}
  else if(k==="down"&&i<st.acts.length-1){var t2=st.acts[i];st.acts[i]=st.acts[i+1];st.acts[i+1]=t2;renderLista();}
});
$("btnAdd").addEventListener("click",function(){abrirDlg(novoAct(tiposDe(st.nivel)[0]),true);});
$("btnOrd").addEventListener("click",function(){
  var pos=function(a){var k=ORDEM.indexOf(a.tipo);return (ehObr(a.tipo,st.nivel)?0:100)+k;};
  st.acts=st.acts.map(function(a,i){return{a:a,i:i};}).sort(function(x,y){return pos(x.a)-pos(y.a)||x.i-y.i;}).map(function(o){return o.a;});
  renderLista();
});

/* ================== escolha do curso / dados ================== */
document.addEventListener("change",function(ev){
  if(ev.target.name==="nivel"){
    var novo=ev.target.value;
    if(st.nivel&&st.nivel!==novo&&st.acts.length&&!confirm("Trocar o curso apaga as atividades já cadastradas, porque as regras mudam. Continuar?")){document.querySelector("input[name=nivel][value="+st.nivel+"]").checked=true;return;}
    if(st.nivel!==novo)st.acts=[];
    st.nivel=novo;["s2","s3","s4","s5"].forEach(function(id){$(id).hidden=false;});$("e_nivel").style.display="none";renderLista();
  }
});
["ingresso","docdata","nome","orient"].forEach(function(id){$(id).addEventListener("input",function(){this.classList.remove("inv");if(st.nivel)conferir();});});
$("docdata").value=hojeISO();
window.addEventListener("beforeunload",function(e){if(st.acts.length){e.preventDefault();e.returnValue="";}});

/* ================== geração do PDF ================== */
function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
function pausa(){return new Promise(function(r){setTimeout(r,0);});}
function setProg(p,t){$("prog").hidden=false;$("prog").value=p;$("statusGer").textContent=t||"";}
function limpaTexto(s,font){
  s=String(s==null?"":s).normalize("NFC").replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,"-").replace(/\s+/g," ").trim();
  var out="";
  for(var ch of s){
    try{font.encodeText(ch);out+=ch;}
    catch(e){var b=ch.normalize("NFD").replace(/[̀-ͯ]/g,"");try{font.encodeText(b);out+=b;}catch(e2){out+="?";}}
  }
  return out;
}
function quebra(s,font,size,w){
  var out=[];String(s).split("\n").forEach(function(par){
    var line="";par.split(/\s+/).forEach(function(word){
      if(!word)return;var t=line?line+" "+word:word;
      if(font.widthOfTextAtSize(t,size)<=w){line=t;return;}
      if(line)out.push(line);
      var wd=word;while(font.widthOfTextAtSize(wd,size)>w&&wd.length>1){var i=wd.length;while(i>1&&font.widthOfTextAtSize(wd.slice(0,i),size)>w)i--;out.push(wd.slice(0,i));wd=wd.slice(i);}
      line=wd;
    });
    out.push(line);
  });
  return out.length?out:[""];
}
var PW=595.28,PH=841.89,ML=40,MB=46,MT=34,CW=PW-80;

function montaIndice(C){
  var fR=C.fR,fB=C.fB,S=function(s){return limpaTexto(s,fR);};
  var pages=[],ops,y,tbl=null;
  function nova(){ops=[];pages.push(ops);y=PH-MT;cabecalho();}
  function cabecalho(){
    var lh=46,wP=C.lP.w*lh/C.lP.h,wU=C.lU.w*lh/C.lU.h;
    ops.push({t:"img",img:C.lP.img,x:ML,y:y-lh,w:wP,h:lh});
    ops.push({t:"img",img:C.lU.img,x:PW-ML-wU,y:y-lh,w:wU,h:lh});
    var L=["UNIVERSIDADE FEDERAL DO ACRE","CENTRO DE CIÊNCIAS BIOLÓGICAS E DA NATUREZA","PROGRAMA DE PÓS-GRADUAÇÃO EM CIÊNCIA ANIMAL NA AMAZÔNIA"],yy=y-14;
    L.forEach(function(l){var s=S(l),w=fB.widthOfTextAtSize(s,8.5);ops.push({t:"txt",s:s,x:(PW-w)/2,y:yy,size:8.5,font:fB});yy-=11.5;});
    y-=lh+6;ops.push({t:"line",x1:ML,y1:y,x2:PW-ML,y2:y,w:.6});y-=12;
  }
  function garante(h){if(y-h<MB){nova();if(tbl)linha(tbl.head,true);}}
  function linha(cells,isHead){
    var pad=3.5,lhh=11,sz=8.8,maxL=1,L=cells.map(function(c){var f=c.bold?fB:fR,ls=quebra(S(c.t),f,sz,c.w-2*pad);maxL=Math.max(maxL,ls.length);return ls;});
    var h=maxL*lhh+2*pad-1;
    if(!isHead)garante(h);
    var x=ML;
    cells.forEach(function(c,i){
      ops.push({t:"rect",x:x,y:y-h,w:c.w,h:h,fill:c.fill||null,stroke:true});
      var f=c.bold?fB:fR,yy=y-pad-sz+1;
      L[i].forEach(function(l){var xx=x+pad;if(c.align==="c")xx=x+(c.w-f.widthOfTextAtSize(l,sz))/2;else if(c.align==="r")xx=x+c.w-pad-f.widthOfTextAtSize(l,sz);ops.push({t:"txt",s:l,x:xx,y:yy,size:sz,font:f});yy-=lhh;});
      x+=c.w;
    });
    y-=h;
  }
  function titulo(t,fill){var s=S(t),h=18;garante(h+30);ops.push({t:"rect",x:ML,y:y-h,w:CW,h:h,fill:fill||0.85,stroke:true});var w=fB.widthOfTextAtSize(s,10.5);ops.push({t:"txt",s:s,x:(PW-w)/2,y:y-13,size:10.5,font:fB});y-=h;}
  function paragrafo(t,sz){var ls=quebra(S(t),fR,sz,CW);ls.forEach(function(l){garante(sz+4);ops.push({t:"txt",s:l,x:ML,y:y-sz,size:sz,font:fR});y-=sz+3.4;});y-=4;}
  nova();
  titulo("PEDIDO DE ATRIBUIÇÃO DE CRÉDITOS EM ATIVIDADES COMPLEMENTARES (ACC)");
  tbl=null;
  var d=C.d,lw=112,vw=CW-lw;
  [["Discente",d.nome],["Curso",d.curso],["Orientador",d.orient],["Ingresso no curso",d.ing],["Data do pedido",d.doc]].forEach(function(r){linha([{w:lw,t:r[0],bold:true,fill:.94},{w:vw,t:r[1]}]);});
  y-=10;
  paragrafo("O(a) discente acima identificado(a) solicita ao Colegiado do Programa a atribuição de créditos em Atividades Complementares, nos termos da "+d.in+", apresentando a comprovação reunida neste arquivo único, de "+C.totalPag+" páginas. Os créditos indicados abaixo foram calculados pelo discente conforme a norma; a atribuição final compete ao Colegiado."+(C.nivel==="M"&&C.itens.some(function(it){return it.a.tipo==="artigo"&&SUP[it.a.qualis];})?" Observação: a IN do Mestrado não prevê Qualis A3 e A4; nesses artigos foram pleiteados 3 créditos, valor do estrato B1, como regra supletiva a ser apreciada pelo Colegiado.":""),9.6);
  /* resumo */
  titulo("RESUMO DOS CRÉDITOS PLEITEADOS");
  var w1=230,w2=70,w3=70,w4=CW-w1-w2-w3;
  tbl={head:[{w:w1,t:"Atividade",bold:true,fill:.94},{w:w2,t:"Atividades",bold:true,fill:.94,align:"c"},{w:w3,t:"Créditos",bold:true,fill:.94,align:"c"},{w:w4,t:"Limite",bold:true,fill:.94}]};
  linha(tbl.head,true);
  C.calc.rows.forEach(function(r){
    if(!r.obr&&r.n===0)return;
    linha([{w:w1,t:TT[r.k].nome+(r.obr?" (obrigatória)":"")},{w:w2,t:String(r.n),align:"c"},{w:w3,t:String(r.cred),align:"c",bold:true},{w:w4,t:r.cap}]);
  });
  linha([{w:w1+w2,t:"Total pleiteado (meta do curso: "+C.calc.meta+" créditos)",bold:true,fill:.94},{w:w3,t:String(C.calc.total),bold:true,align:"c",fill:.94},{w:w4,t:"",fill:.94}]);
  tbl=null;y-=12;
  /* relação */
  titulo("RELAÇÃO DOS COMPROVANTES ANEXADOS");
  var c1=38,c3=70,c2=CW-c1-c3;
  tbl={head:[{w:c1,t:"Item",bold:true,fill:.94,align:"c"},{w:c2,t:"Documento (arquivo)",bold:true,fill:.94},{w:c3,t:"Páginas",bold:true,fill:.94,align:"c"}]};
  linha(tbl.head,true);
  C.itens.forEach(function(it){
    linha([{w:CW,t:it.num+". "+TT[it.a.tipo].nome+(ehObr(it.a.tipo,C.nivel)?" (obrigatória)":"")+" — "+it.resumo,bold:true,fill:.9}]);
    it.segs.forEach(function(sg,j){
      linha([{w:c1,t:it.num+"."+(j+1),align:"c"},{w:c2,t:sg.f.role+" ("+sg.f.name+")"},{w:c3,t:sg.pag,align:"c"}]);
    });
  });
  tbl=null;
  return pages;
}
function resumoAtiv(a,n){
  var p=[];var d=parseData(a.data);
  p.push(a.desc);
  if(d)p.push(fmtBR(d));
  if(a.tipo==="ouvinte"&&(+a.qtd||1)>1)p.push((+a.qtd)+" bancas");
  if(a.tipo==="artigo"){if(a.periodico)p.push(a.periodico);p.push("Qualis "+(a.qualis==="Outro"?"não listado":a.qualis)+(n==="M"&&SUP[a.qualis]?" (regra supletiva)":""));if(n==="M"&&a.sit==="ace")p.push("aceito (no prelo)");}
  if(a.tipo==="docencia"){p.push(a.mod==="decl"?"declaração":"estágio");if(a.horas)p.push(a.horas+" h");}
  if(a.tipo==="ext"&&a.horas)p.push(a.horas+" h no semestre");
  return p.join(" · ");
}

function rotulaCarimbo(page,txt,font){
  var cb=page.getCropBox?page.getCropBox():page.getMediaBox();
  var rot=((page.getRotation().angle%360)+360)%360,size=8,m=14,w=font.widthOfTextAtSize(txt,size),W=cb.width,H=cb.height,x,y,r;
  if(rot===0){x=W-m-w;y=m;r=0;}
  else if(rot===90){x=W-m;y=H-m-w;r=90;}
  else if(rot===180){x=m+w;y=H-m;r=180;}
  else{x=m;y=m+w;r=270;}
  page.drawText(txt,{x:cb.x+x,y:cb.y+y,size:size,font:font,color:PL.rgb(.25,.25,.25),rotate:PL.degrees(r)});
}
async function imgParaPagina(out,file){
  var bm=await createImageBitmap(file);
  var mx=2400,sc=Math.min(1,mx/Math.max(bm.width,bm.height)),cw=Math.round(bm.width*sc),ch=Math.round(bm.height*sc);
  var cv=document.createElement("canvas");cv.width=cw;cv.height=ch;var cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,cw,ch);cx.drawImage(bm,0,0,cw,ch);bm.close&&bm.close();
  var blob=await new Promise(function(r){cv.toBlob(r,"image/jpeg",0.9);});
  var bytes=new Uint8Array(await blob.arrayBuffer());cv.width=cv.height=1;
  var im=await out.embedJpg(bytes),land=cw>ch,pw=land?PH:PW,ph=land?PW:PH,mg=24;
  var pg=out.addPage([pw,ph]),s=Math.min((pw-2*mg)/cw,(ph-2*mg)/ch),w=cw*s,h=ch*s;
  pg.drawImage(im,{x:(pw-w)/2,y:(ph-h)/2,width:w,height:h});
}

async function gerar(){
  var n=st.nivel,bad=[];
  var chk=function(id,ok){var e=$(id);e.classList.toggle("inv",!ok);if(!ok)bad.push(e);};
  chk("nome",!!$("nome").value.trim());chk("orient",!!$("orient").value.trim());chk("ingresso",!!parseData($("ingresso").value));chk("docdata",!!parseData($("docdata").value));
  var comArq=st.acts.filter(valida);
  var r=$("resumoErro");r.style.display="none";
  var msg=[];if(bad.length)msg.push("preencha os campos destacados em vermelho (seus dados)");if(!comArq.length)msg.push("cadastre ao menos uma atividade com comprovante anexado");
  if(msg.length){r.textContent="Para gerar: "+msg.join("; ")+".";r.style.display="block";(bad[0]||$("btnAdd")).scrollIntoView({behavior:"smooth",block:"center"});return;}
  $("btnGerar").disabled=true;$("resultado").style.display="none";
  if(st.url){URL.revokeObjectURL(st.url);st.url=null;}
  try{
    setProg(2,"Preparando…");await pausa();
    await usaPdfLib();
    var out=await PL.PDFDocument.create();
    var fR=await out.embedFont(PL.StandardFonts.Helvetica),fB=await out.embedFont(PL.StandardFonts.HelveticaBold),fS=fR;
    var iP=await out.embedJpg(b64(LOGO_P)),iU=await out.embedJpg(b64(LOGO_U));
    var calc=calcular(n,st.acts);
    /* segmentos */
    var itens=[],todos=[],num=0;
    st.acts.forEach(function(a){if(!valida(a))return;num++;var it={num:num,a:a,resumo:limpaTexto(resumoAtiv(a,n),fR),segs:[]};a.files.forEach(function(f){var sg={f:f,pages:f.pages,ini:0,fim:0,pag:""};it.segs.push(sg);todos.push(sg);});itens.push(it);});
    var totDoc=todos.reduce(function(s,x){return s+x.pages;},0);
    var d={nome:$("nome").value.trim(),orient:$("orient").value.trim(),curso:n==="M"?"Mestrado":"Doutorado",ing:fmtBR(parseData($("ingresso").value)),doc:fmtExt(parseData($("docdata").value)),in:n==="M"?"Instrução Normativa nº 02/2018 do Colegiado (Mestrado)":"Instrução Normativa nº 01/2018 do Colegiado (Doutorado)"};
    var nIdx=1,lay;
    for(var pass=0;pass<5;pass++){
      var p=nIdx+1;todos.forEach(function(sg){sg.ini=p;sg.fim=p+sg.pages-1;sg.pag=sg.pages>1?sg.ini+" a "+sg.fim:String(sg.ini);p+=sg.pages;});
      lay=montaIndice({fR:fR,fB:fB,lP:{img:iP,w:iP.width,h:iP.height},lU:{img:iU,w:iU.width,h:iU.height},d:d,calc:calc,itens:itens,nivel:n,totalPag:nIdx+totDoc});
      if(lay.length===nIdx)break;nIdx=lay.length;
    }
    var total=nIdx+totDoc;
    /* desenha índice */
    lay.forEach(function(ops){
      var pg=out.addPage([PW,PH]);
      ops.forEach(function(o){
        if(o.t==="txt")pg.drawText(o.s,{x:o.x,y:o.y,size:o.size,font:o.font,color:PL.rgb(0,0,0)});
        else if(o.t==="rect")pg.drawRectangle({x:o.x,y:o.y,width:o.w,height:o.h,color:o.fill!=null?PL.rgb(o.fill,o.fill,o.fill):undefined,borderColor:o.stroke?PL.rgb(.35,.35,.35):undefined,borderWidth:o.stroke?.5:0});
        else if(o.t==="line")pg.drawLine({start:{x:o.x1,y:o.y1},end:{x:o.x2,y:o.y2},thickness:o.w,color:PL.rgb(.2,.2,.2)});
        else if(o.t==="img")pg.drawImage(o.img,{x:o.x,y:o.y,width:o.w,height:o.h});
      });
    });
    /* anexos */
    var feitos=0,numerar=$("optNum").checked,pgAtual=nIdx;
    for(var i=0;i<todos.length;i++){
      var sg=todos[i],f=sg.f;
      setProg(8+Math.round(80*i/todos.length),"Juntando "+(i+1)+" de "+todos.length+": "+f.name);await pausa();
      var antes=out.getPageCount();
      if(f.kind==="pdf"){
        var src=await PL.PDFDocument.load(await f.file.arrayBuffer(),{updateMetadata:false});
        var cps=await out.copyPages(src,src.getPageIndices());
        cps.forEach(function(c){out.addPage(c);});
      }else await imgParaPagina(out,f.file);
      var add=out.getPageCount()-antes;
      if(add!==sg.pages)throw new Error("O arquivo “"+f.name+"” teve número de páginas diferente do esperado.");
    }
    setProg(92,"Numerando as páginas…");await pausa();
    var pgs=out.getPages();
    for(var k=0;k<pgs.length;k++){
      if(k<nIdx||numerar)rotulaCarimbo(pgs[k],"ACC - pág. "+(k+1)+" de "+pgs.length,fR);
    }
    out.setTitle("Pedido de créditos em ACC - "+limpaTexto(d.nome,fR));out.setProducer("Gerador de pedido de ACC - PPGCIAM/Ufac");out.setCreator("PPGCIAM/Ufac");
    setProg(96,"Finalizando o arquivo…");await pausa();
    var bytes=await out.save();
    var blob=new Blob([bytes],{type:"application/pdf"});st.url=URL.createObjectURL(blob);
    var slug=function(s){return s.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"_").replace(/^_|_$/g,"");};
    var fn="ACC_"+(n==="M"?"Mestrado":"Doutorado")+"_"+slug(d.nome).slice(0,40)+".pdf";
    $("btnBaixar").href=st.url;$("btnBaixar").setAttribute("download",fn);$("btnAbrir").href=st.url;
    $("resTit").textContent="PDF pronto: "+fn;
    $("resDet").textContent=total+" páginas ("+nIdx+" de índice e "+totDoc+" de comprovantes), "+fmtTam(blob.size)+".";
    $("resultado").style.display="block";setProg(100,"");$("prog").hidden=true;
    $("resultado").scrollIntoView({behavior:"smooth",block:"center"});
    window.__ultimo={bytes:bytes.length,total:total,nIdx:nIdx};
  }catch(e){
    $("prog").hidden=true;$("statusGer").textContent="";
    r.textContent="Não foi possível gerar o PDF: "+(e&&e.message?e.message:e)+" Tente remover o arquivo indicado e anexá-lo novamente em outro formato.";r.style.display="block";
  }finally{$("btnGerar").disabled=false;}
}
$("btnGerar").addEventListener("click",gerar);
window.__t={st:st,calcular:calcular,conferir:conferir,ed:function(){return ed;}};
})();
