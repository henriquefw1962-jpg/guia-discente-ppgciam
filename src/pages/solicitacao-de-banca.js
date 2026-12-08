// [CONFERIR: as regras de banca e de memória de banca seguem a Normativa 01/2026 vigente, cujo texto não está em referencias/ (o .docx lá é versão anterior). Conferir artigos quando o texto vigente estiver na pasta. Ver docs/divergencias-fase2.md]
import { LOGOS_X } from '../generators/logos.js';
(function(){
"use strict";
var LOGO_P="data:image/jpeg;base64,"+LOGOS_X["26dbc63dc3"];
var LOGO_U="data:image/jpeg;base64,"+LOGOS_X["1e14a81569"];

var ETAPAS={
  pre:{titulo:"SOLICITAÇÃO DE PRÉ-QUALIFICAÇÃO",nome:"Pré-qualificação"},
  qual:{titulo:"SOLICITAÇÃO DE QUALIFICAÇÃO",nome:"Qualificação"},
  def:{titulo:"SOLICITAÇÃO DE DEFESA",nome:"Defesa"}
};
var FUNCOES=[
  ["ori","Orientador (Presidente)"],
  ["coo","Coorientador"],
  ["cooP","Coorientador (presidente, na ausência do orientador)"],
  ["tit","Membro titular"],
  ["sup","Suplente"]
];
var VINCS=[
  ["UP","Interno à UFAC e ao Programa"],
  ["U","Interno à UFAC, externo ao Programa"],
  ["P","Externo à UFAC, interno ao Programa"],
  ["E","Externo à UFAC e ao Programa"]
];
var VINCL={};VINCS.forEach(function(x){VINCL[x[0]]=x[1];});
var ROTULO={};FUNCOES.forEach(function(x){ROTULO[x[0]]=x[1];});
var MESES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];

var REGRAS={
  pre:{
    M:["Fazer a pré-qualificação em até 5 meses da data de matrícula (art. 55, I).","Solicitar via SEI, com o pré-projeto em anexo (art. 55, I).","Entregar o pré-projeto (PDF e Word) aos membros da banca com antecedência mínima de 10 dias (art. 55, II).","Presencial ou remota; se remota, obrigatoriamente síncrona (art. 55, parágrafo único).","Banca com no mínimo 1 membro titular externo à UFAC e ao Programa (Normativa 01/2026, art. 4º)."],
    D:["Fazer a pré-qualificação em até 5 meses da data de matrícula (art. 60, I).","Solicitar via SEI, com o projeto em anexo (art. 60, I).","Entregar o projeto (PDF e Word) aos membros da banca com antecedência mínima de 10 dias (art. 60, II).","Presencial ou remota; se remota, obrigatoriamente síncrona (art. 60, parágrafo único).","Banca com no mínimo 1 membro titular externo à UFAC e ao Programa (Normativa 01/2026, art. 4º)."]
  },
  qual:{
    M:["Fazer a qualificação em até 20 meses da data de matrícula, após aprovação na pré-qualificação (art. 56, I).","Protocolar a solicitação, em formulário específico via SEI, no mínimo 15 dias antes da data sugerida (art. 57 e art. 58, parágrafo único).","Entregar o texto (PDF e Word) aos membros da banca com antecedência mínima de 15 dias (art. 56, III).","Banca de 4 doutores no mínimo: orientador ou coorientador, ao menos 2 membros titulares externos à UFAC e ao Programa e 1 suplente (art. 58; Normativa 01/2026, art. 5º). Não se exige membro interno (Normativa, art. 5º, § 2º).","Presencial ou remota; se remota, obrigatoriamente síncrona (art. 59, parágrafo único)."],
    D:["Fazer a qualificação em até 40 meses da data de matrícula, após aprovação na pré-qualificação (art. 61, I).","Protocolar a solicitação, em formulário específico via SEI, no mínimo 15 dias antes da data sugerida (art. 63 e art. 64, parágrafo único).","Entregar o texto (PDF e Word) aos membros da banca com antecedência mínima de 15 dias (art. 61, III).","Banca de 4 doutores no mínimo: orientador ou coorientador, ao menos 2 membros titulares externos à UFAC e ao Programa e 1 suplente (art. 64; Normativa 01/2026, art. 5º). Não se exige membro interno (Normativa, art. 5º, § 2º).","Presencial ou remota; se remota, obrigatoriamente síncrona (art. 65, parágrafo único)."]
  },
  def:{
    M:["Requerer a defesa via SEI, com no mínimo 30 dias de antecedência da data prevista (art. 68).","Banca de 3 membros titulares e 1 suplente, sem contar o coorientador (salvo falta do orientador); o orientador preside (art. 70, § 1º).","Ao menos 2 membros titulares externos à UFAC e ao Programa (Normativa 01/2026, art. 5º).","Ao menos 1 membro titular, diverso do orientador e do coorientador, que tenha participado da banca de qualificação do(a) discente (memória de banca), salvo impedimento de força maior decidido pelo Colegiado (Normativa 01/2026, art. 6º).","Presencial ou remota; se remota, obrigatoriamente síncrona (art. 71, parágrafo único)."],
    D:["Requerer a defesa via SEI, com no mínimo 30 dias de antecedência da data prevista (art. 68).","Banca de 5 membros titulares e 2 suplentes, sem contar o coorientador (salvo falta do orientador); o orientador preside (art. 70, § 2º).","Ao menos 2 membros titulares externos à UFAC e ao Programa (Normativa 01/2026, art. 5º).","Ao menos 1 membro titular, diverso do orientador e do coorientador, que tenha participado da banca de qualificação do(a) discente (memória de banca), salvo impedimento de força maior decidido pelo Colegiado (Normativa 01/2026, art. 6º).","Presencial ou remota; se remota, obrigatoriamente síncrona (art. 71, parágrafo único)."]
  }
};

var st={etapa:null,nivel:null,membros:[],tocou:false,gerou:false};
var $=function(id){return document.getElementById(id);};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function v(id){return ($(id).value||"").trim();}

/* ---------- datas ---------- */
function hojeISO(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function parseData(s){
  s=(s||"").trim();var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if(!m){var b=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s);if(!b)return null;m=[0,b[3],b[2],b[1]];}
  var a=+m[1],me=+m[2],d=+m[3];var t=Date.UTC(a,me-1,d);var c=new Date(t);
  if(c.getUTCFullYear()!==a||c.getUTCMonth()!==me-1||c.getUTCDate()!==d)return null;
  return {a:a,m:me,d:d,t:t};
}
function dias(de,ate){return Math.round((ate.t-de.t)/86400000);}
function fmtBR(p){return String(p.d).padStart(2,"0")+"/"+String(p.m).padStart(2,"0")+"/"+p.a;}
function fmtExt(p){return p.d+" de "+MESES[p.m-1]+" de "+p.a;}

/* ---------- CPF e telefone ---------- */
function cpfDigits(s){return (s||"").replace(/\D/g,"");}
function cpfMask(s){var d=cpfDigits(s).slice(0,11),o=d;
  if(d.length>9)o=d.slice(0,3)+"."+d.slice(3,6)+"."+d.slice(6,9)+"-"+d.slice(9);
  else if(d.length>6)o=d.slice(0,3)+"."+d.slice(3,6)+"."+d.slice(6);
  else if(d.length>3)o=d.slice(0,3)+"."+d.slice(3);
  return o;}
function cpfOk(s){var d=cpfDigits(s);if(d.length!==11||/^(\d)\1{10}$/.test(d))return false;
  for(var t=9;t<11;t++){var sum=0;for(var i=0;i<t;i++)sum+=(+d[i])*(t+1-i);var r=(sum*10)%11%10;if(r!==+d[t])return false;}
  return true;}
function telFmt(s){var d=(s||"").replace(/\D/g,"");
  if(d.length===11)return "("+d.slice(0,2)+") "+d.slice(2,7)+"-"+d.slice(7);
  if(d.length===10)return "("+d.slice(0,2)+") "+d.slice(2,6)+"-"+d.slice(6);
  return (s||"").trim();}
/* Mensagem de erro de um campo do membro da banca ("" = campo ok). Usada ao gerar e enquanto a pessoa corrige. */
function msgCampo(k,val,semcpf){
  var txt=(val||"").trim(),d=txt.replace(/\D/g,"");
  if(k==="cpf"){
    if(semcpf)return "";
    if(!txt)return "Informe o CPF.";
    if(d.length<11)return "CPF incompleto: informe os 11 números.";
    if(!cpfOk(txt))return "CPF inválido. Confira os números.";
    return "";
  }
  if(k==="tel"){
    if(!txt)return "Preencha este campo.";
    if(semcpf)return (d.length<7||d.length>15)?"Informe o telefone completo, com o código do país.":"";
    if(d.length===10||d.length===11)return "";
    if((d.length===12||d.length===13)&&d.slice(0,2)==="55")return "";
    return "Informe o telefone com DDD (10 ou 11 números).";
  }
  if(k==="email")return emailOk(txt)?"":"Informe um e-mail válido.";
  return "";
}
function emailOk(s){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((s||"").trim());}
function isUfac(s){return /\bufac\b|universidade federal do acre/i.test(s||"");}
/* Normativa 01/2026, art. 5º, § 1º: só é externo à UFAC e ao Programa quem não integra o corpo docente do PPGCIAM e não tem vínculo funcional com a UFAC (vínculo E). */
function ehExterno(m){return m.vinc==="E";}
function nomeAbrev(s){return /(^|\s)(dr|dra|prof|profa|prof\.|profº|drº)\.?(\s|$)/i.test(s)||/(^|\s)[A-Za-zÀ-ÿ]\.(\s|$)/.test(s);}

/* ---------- elenco inicial ---------- */
function elencoPadrao(){
  var e=st.etapa,n=st.nivel;if(!e||!n)return [];
  var f;
  if(e==="pre")f=["ori","tit","tit"];
  else if(e==="qual")f=["ori","tit","tit","sup"];
  else if(n==="M")f=["ori","tit","tit","sup"];
  else f=["ori","tit","tit","tit","tit","sup","sup"];
  return f.map(function(x){var m=novoMembro(x);if(x==="ori")m.vinc="UP";return m;});
}
function novoMembro(f){return {nome:"",inst:"",funcao:f||"tit",vinc:"",memoria:false,cpf:"",semcpf:false,tel:"",email:""};}

/* ---------- interface ---------- */
function etapaNivel(){
  var e=document.querySelector('input[name=etapa]:checked'),n=document.querySelector('input[name=nivel]:checked');
  st.etapa=e?e.value:null;st.nivel=n?n.value:null;
}
function atualizaEscolha(){
  etapaNivel();
  var ok=st.etapa&&st.nivel;
  ["s3","s4","s5","s6"].forEach(function(id){$(id).hidden=!ok;});
  var box=$("regras");
  if(ok){
    var li=REGRAS[st.etapa][st.nivel].map(function(t){return "<li>"+esc(t)+"</li>";}).join("");
    var extra="<li>A composição da banca é submetida à apreciação e aprovação do Colegiado (Normativa 01/2026, art. 7º, § 2º). É externo à UFAC e ao Programa quem não integra o corpo docente do PPGCIAM, em qualquer categoria, nem tem vínculo funcional com a UFAC (art. 5º, § 1º). Orientador e coorientador não contam para o mínimo de externos (art. 5º, § 3º).</li>";
    box.innerHTML="<h3>O que as normas pedem para esta solicitação</h3><ul>"+li+extra+"</ul><p class='fonte'>Artigos do Regimento Interno do Programa (2022), exceto quando indicado.</p>"+
      "<p class='fonte'>Quer calcular seus prazos? Use a calculadora do <a href='"+(st.nivel==="M"?"guia-mestrado.html":"guia-doutorado.html")+"#calculadora' target='_blank' rel='noopener'>Guia do Discente</a>.</p>";
    box.hidden=false;
    $("lblTitulo").textContent=st.nivel==="M"?"Título da dissertação":"Título da tese";
    if(!st.tocou)st.membros=elencoPadrao();
    renderMembros();$("blocoMem").hidden=st.etapa!=="def";
    conferir();
  }else{box.hidden=true;}
  $("e_etapa").style.display="none";$("e_nivel").style.display="none";
}
function optHtml(sel){return FUNCOES.map(function(f){return "<option value='"+f[0]+"'"+(f[0]===sel?" selected":"")+">"+esc(f[1])+"</option>";}).join("");}
function optVinc(sel){return "<option value=''>Selecione o vínculo</option>"+VINCS.map(function(f){return "<option value='"+f[0]+"'"+(f[0]===sel?" selected":"")+">"+esc(f[1])+"</option>";}).join("");}
function renderMembros(){
  var h="";
  st.membros.forEach(function(m,i){
    h+="<div class='membro' data-i='"+i+"'>"+
    "<div class='cab'><strong>Membro "+(i+1)+"</strong>"+(st.membros.length>1?"<button type='button' class='btn mini' data-rm='"+i+"'>Remover</button>":"")+"</div>"+
    "<div class='campo'><label for='m"+i+"n'>Nome completo (sem abreviações)</label><input type='text' id='m"+i+"n' data-k='nome' data-req='1' value='"+esc(m.nome)+"'><div class='err'>Preencha este campo.</div></div>"+
    "<div class='grid2'>"+
    "<div class='campo'><label for='m"+i+"i'>Instituição (sigla)</label><input type='text' id='m"+i+"i' data-k='inst' data-req='1' placeholder='Ex.: UFAC' value='"+esc(m.inst)+"'><div class='err'>Preencha este campo.</div></div>"+
 "<div class='campo'><label for='m"+i+"f'>Função na banca</label><select id='m"+i+"f' data-k='funcao'>"+optHtml(m.funcao)+"</select></div></div>"+
    "<div class='campo'><label for='m"+i+"v'>Vínculo</label><select id='m"+i+"v' data-k='vinc'>"+optVinc(m.vinc)+"</select><div class='err'>Escolha o vínculo.</div>"+
    "<label class='chk memlab'"+(st.etapa==="def"&&m.funcao==="tit"?"":" hidden")+"><input type='checkbox' data-k='memoria'"+(m.memoria?" checked":"")+"> Participou da banca de qualificação deste(a) discente (memória de banca)</label></div>"+
    "<div class='grid3'>"+
    "<div class='campo'><label for='m"+i+"c'>CPF</label><input type='text' inputmode='numeric' id='m"+i+"c' data-k='cpf' data-cpf='1' placeholder='000.000.000-00' value='"+esc(m.cpf)+"'"+(m.semcpf?" disabled":"")+"><div class='err'>Informe o CPF.</div>"+
    "<label class='chk'><input type='checkbox' data-k='semcpf'"+(m.semcpf?" checked":"")+"> Não possui CPF (estrangeiro)</label></div>"+
    "<div class='campo'><label for='m"+i+"t'>Telefone</label><input type='tel' id='m"+i+"t' data-k='tel' data-req='1' placeholder='(68) 99999-9999' value='"+esc(m.tel)+"'><div class='err'>Preencha este campo.</div></div>"+
    "<div class='campo'><label for='m"+i+"e'>E-mail</label><input type='email' id='m"+i+"e' data-k='email' data-req='1' value='"+esc(m.email)+"'><div class='err'>Informe um e-mail válido.</div></div>"+
    "</div></div>";
  });
  $("membros").innerHTML=h;
}

/* ---------- conferência ---------- */
function titulares(){return st.membros.filter(function(m){return ["ori","cooP","tit"].indexOf(m.funcao)>-1;});}
function suplentes(){return st.membros.filter(function(m){return m.funcao==="sup";});}
function conferir(){
  var out=[],e=st.etapa,n=st.nivel;
  if(!e||!n){$("confLista").innerHTML="";return [];}
  var A=function(t,x){out.push({t:t,x:x});};
  /* antecedência */
  var dd=parseData(v("docdata")),dia=parseData(v("dia"));
  if(dd&&dia){
    var q=dias(dd,dia);
    var min=e==="def"?30:(e==="qual"?15:10);
    var o=e==="def"?"para requerer a defesa via SEI":(e==="qual"?"para protocolar a solicitação":"para entregar o pré-projeto à banca");
    var art=e==="def"?"RI, art. 68":(e==="qual"?(n==="M"?"RI, art. 58, parágrafo único":"RI, art. 64, parágrafo único"):(n==="M"?"RI, art. 55, II":"RI, art. 60, II"));
    if(q<0)A("warn","A data da banca ("+fmtBR(dia)+") é anterior à data do documento ("+fmtBR(dd)+").");
    else if(q<min)A("warn","Antecedência de "+q+" dia(s) entre a data do documento ("+fmtBR(dd)+") e a banca ("+fmtBR(dia)+"). O mínimo "+o+" é de "+min+" dias ("+art+").");
    else A("ok","Antecedência de "+q+" dias; o mínimo "+o+" é de "+min+" dias ("+art+").");
    if(e==="qual"&&q>=min)A("info","Lembre-se de entregar o texto da qualificação (PDF e Word) aos membros da banca com no mínimo 15 dias de antecedência.");
  }else{A("info","Informe o dia da banca para conferir a antecedência mínima.");}
  /* banca */
  var T=titulares(),S=suplentes(),M=st.membros;
  var TT=M.filter(function(m){return m.funcao==="tit";});
  var temOri=M.some(function(m){return m.funcao==="ori"||m.funcao==="cooP";});
  if(!temOri&&!(e==="qual"&&M.some(function(m){return m.funcao==="coo";})))A("warn","Inclua o orientador, que preside a banca.");
  var vincOk=TT.every(function(m){return !!m.vinc;});
  if(!vincOk)A("info","Escolha o vínculo de cada membro titular para a conferência completa da banca.");
  var EX=TT.filter(ehExterno).length;
  if(e==="qual"){
    var falta=[];
    if(!M.some(function(m){return m.funcao==="ori"||m.funcao==="coo"||m.funcao==="cooP";}))falta.push("orientador ou coorientador");
    if(EX<2)falta.push("2 membros titulares externos à UFAC e ao Programa (identificados: "+EX+")");
    if(!S.length)falta.push("1 suplente");
    var artq=n==="M"?"art. 58":"art. 64";
    if(falta.length)A("warn","Banca de qualificação incompleta. Faltam: "+falta.join(", ")+" (Normativa 01/2026, art. 5º; RI, "+artq+"). Orientador e coorientador não contam como externos.");
    else A("ok","Banca com os componentes previstos: orientador ou coorientador, ao menos 2 membros titulares externos à UFAC e ao Programa e suplente (Normativa 01/2026, art. 5º; RI, "+artq+"). Não se exige membro interno (art. 5º, § 2º).");
  }else if(e==="def"){
    var rt=n==="M"?3:5,rs=n==="M"?1:2,pa=n==="M"?"§ 1º":"§ 2º";
    if(T.length!==rt)A("warn","A banca tem "+T.length+" titular(es) e o RI prevê "+rt+", sem contar o coorientador (art. 70, "+pa+").");
    else A("ok",rt+" membros titulares, como prevê o RI (art. 70, "+pa+").");
    if(S.length!==rs)A("warn","A banca tem "+S.length+" suplente(s) e o RI prevê "+rs+" (art. 70, "+pa+").");
    else A("ok",rs+" suplente(s), como prevê o RI (art. 70, "+pa+").");
    if(EX<2)A("warn","São necessários ao menos 2 membros titulares externos à UFAC e ao Programa; foram identificados "+EX+" pelo vínculo informado (Normativa 01/2026, art. 5º). Orientador e coorientador não contam.");
    else A("ok","Ao menos 2 membros titulares externos à UFAC e ao Programa (Normativa 01/2026, art. 5º).");
    /* memória de banca (art. 6º) */
    var NM=TT.filter(function(m){return m.memoria;}).length;
    var disp=$("dispMem")&&$("dispMem").checked;
    if(disp){
      A("info","Dispensa da memória de banca por força maior: o requerimento fundamentado, com a documentação comprobatória, deve ser apresentado com o pedido de defesa e será decidido pelo Colegiado (Normativa 01/2026, art. 6º, §§ 3º e 4º). Agenda e distância não são força maior (§ 5º).");
    }else if(NM<1)A("warn","Marque ao menos 1 membro titular, diverso do orientador e do coorientador, que participou da banca de qualificação do(a) discente (memória de banca, Normativa 01/2026, art. 6º). Sem isso, só a dispensa por força maior, decidida pelo Colegiado, permite a defesa.");
    else A("ok",NM+" membro(s) titular(es) com memória de banca (Normativa 01/2026, art. 6º). A participação é comprovada pela ata da qualificação (art. 6º, § 1º).");
  }else{
    if(EX<1)A("warn","É necessário ao menos 1 membro titular externo à UFAC e ao Programa (identificados: "+EX+"; Normativa 01/2026, art. 4º). Orientador e coorientador não contam.");
    else A("ok","Ao menos 1 membro titular externo à UFAC e ao Programa (Normativa 01/2026, art. 4º).");
    A("info","O Regimento não fixa o número de membros da banca de pré-qualificação. Confirme a composição com o orientador e a Secretaria.");
  }
  if(TT.some(function(m){return m.vinc==="P"||m.vinc==="U";}))A("info","Membro titular com vínculo “externo à UFAC, interno ao Programa” ou “interno à UFAC, externo ao Programa” não conta como externo à UFAC e ao Programa (Normativa 01/2026, art. 5º, § 1º).");
  M.forEach(function(m,i){
    var ins=(m.inst||"").trim();
    if((m.vinc==="P"||m.vinc==="E")&&ins&&isUfac(ins))A("warn","Membro "+(i+1)+": vínculo “externo à UFAC” com instituição UFAC. Confira.");
    if((m.vinc==="UP"||m.vinc==="U")&&ins&&!isUfac(ins))A("warn","Membro "+(i+1)+": vínculo “interno à UFAC” com instituição “"+ins+"”. Confira.");
    if(m.nome&&nomeAbrev(m.nome))A("warn","Membro "+(i+1)+": escreva o nome completo, sem abreviações nem títulos (Dr., Profa. etc.).");
    if(!m.semcpf&&cpfDigits(m.cpf).length===11&&!cpfOk(m.cpf))A("warn","Membro "+(i+1)+": o CPF informado parece inválido. Confira os números.");
  });
  var h=out.map(function(o){var ic=o.t==="ok"?"✓":(o.t==="warn"?"!":"i");return "<li class='"+o.t+"'><span class='ic' aria-hidden='true'>"+ic+"</span><span>"+esc(o.x)+"</span></li>";}).join("");
  $("confLista").innerHTML=h||"<li class='vazio'>Preencha os dados para ver a conferência.</li>";
  return out;
}

/* ---------- validação ---------- */
function marca(el,bad){
  el.classList.toggle("inv",bad);
}
function validar(){
  var bad=[];
  ["area","linha","aluno","orient","titulo","dia","hora","local","docdata"].forEach(function(id){
    var el=$(id),b=!el.value.trim();
    if(id==="dia"||id==="docdata")b=b||!parseData(el.value);
    marca(el,b);if(b)bad.push(el);
  });
  if(!st.membros.length){bad.push($("addM"));}
  if(st.etapa==="def"&&$("dispMem").checked){var bd=!$("dispTxt").value.trim();marca($("dispTxt"),bd);if(bd)bad.push($("dispTxt"));}
  st.membros.forEach(function(m,i){
    var root=document.querySelector(".membro[data-i='"+i+"']");
    root.querySelectorAll("[data-k]").forEach(function(el){
      var k=el.getAttribute("data-k");if(k==="vinc"){var bv=el.value==="";marca(el,bv);if(bv)bad.push(el);return;}if(k==="funcao"||k==="semcpf"||k==="memoria")return;
      var b=false,val=el.value.trim();
      if(k==="cpf"||k==="tel"||k==="email"){var msg=msgCampo(k,val,m.semcpf);b=!!msg;if(b&&el.nextElementSibling&&el.nextElementSibling.classList.contains("err"))el.nextElementSibling.textContent=msg;}
      else b=val==="";
      marca(el,b);if(b)bad.push(el);
    });
  });
  return bad;
}

/* ---------- documento ---------- */
function linhaCampo(rot,val){return "<tr><td colspan='3'>"+esc(rot)+" <span class='v'>"+esc(val)+"</span></td></tr>";}
function gerarDoc(){
  var e=ETAPAS[st.etapa],M=st.membros;
  var dia=parseData(v("dia")),dd=parseData(v("docdata"));
  var hora=v("hora")+($("acre").checked?" (horário do Acre)":"");
  var mest=st.nivel==="M";
  var h="";
  h+="<table class='frame'><thead><tr><td><div class='hd'><img src='"+LOGO_P+"' alt='PPGCIAM'><div class='tx'>UNIVERSIDADE FEDERAL DO ACRE<br>CENTRO DE CIÊNCIAS BIOLÓGICAS E DA NATUREZA<br>PROGRAMA DE PÓS-GRADUAÇÃO EM CIÊNCIA ANIMAL NA AMAZÔNIA</div><img src='"+LOGO_U+"' alt='Ufac'></div></td></tr></thead>";
  h+="<tfoot><tr><td><div class='ft'><div>Centro de Ciências Biológicas e da Natureza<br>Universidade Federal do Acre – PPGCIAM<br>Rod. BR 364, km 4 – Distrito Industrial<br>Bloco Laércio Wanderley da Nóbrega<br>Rio Branco, Acre – Brasil – CEP 69920-900</div><div>E-mail: ppgciam@ufac.br<br>Site: https://www3.ufac.br/ppg/ppgciam</div></div></td></tr></tfoot>";
  h+="<tbody><tr><td><div class='ct'>";
  h+="<div class='tbar'>"+e.titulo+"</div>";
  h+="<table class='g'>";
  h+=linhaCampo("Área de Concentração:",v("area"));
  h+=linhaCampo("Linha de Pesquisa:",v("linha"));
  h+="<tr><td colspan='3'>Nível: ( "+(mest?"X":"&nbsp;")+" )Mestrado &nbsp;&nbsp;( "+(mest?"&nbsp;":"X")+" ) Doutorado</td></tr>";
  h+=linhaCampo("Nome do Aluno:",v("aluno"));
  h+="<tr><td colspan='3'>Nome do Orientador: <span class='v'>"+esc(v("orient"))+"</span><br>Nome do Coorientador (se houver): <span class='v'>"+esc(v("coori")||"Não há")+"</span></td></tr>";
  h+=linhaCampo(mest?"Título da Dissertação:":"Título da Tese:",v("titulo"));
  h+=linhaCampo("Dia:",fmtBR(dia));
  h+=linhaCampo("Horário:",hora);
  h+=linhaCampo("Local:",v("local"));
  h+="</table>";
  h+="<table class='g g2'><thead><tr><th class='cinza' colspan='3'>MEMBROS DA BANCA EXAMINADORA</th></tr><tr><th style='width:34%'>Nome Completo (Sem abreviações):</th><th style='width:22%'>Instituição (Sigla):</th><th>Função na Banca / Vínculo</th></tr></thead><tbody>";
  M.forEach(function(m,i){h+="<tr><td>"+(i+1)+". "+esc(m.nome)+"</td><td>"+esc(m.inst)+"</td><td>"+esc(ROTULO[m.funcao])+"<span class='vf'>"+esc(VINCL[m.vinc]||"")+"</span>"+(st.etapa==="def"&&m.funcao==="tit"&&m.memoria?"<span class='vf'>Memória de banca</span>":"")+"</td></tr>";});
  h+="</tbody></table>";
  h+="<table class='g g2'><thead><tr><th style='width:7%'></th><th style='width:27%'>CPF:</th><th style='width:26%'>Telefone:</th><th>E-mail:</th></tr></thead><tbody>";
  M.forEach(function(m,i){h+="<tr><td class='n'>"+(i+1)+".</td><td>"+esc(m.semcpf?"Não possui":cpfMask(m.cpf))+"</td><td>"+esc(telFmt(m.tel))+"</td><td style='word-break:break-all'>"+esc(m.email)+"</td></tr>";});
  h+="</tbody></table>";
  if(st.etapa==="def"&&$("dispMem").checked)h+="<p class='dispmem'><strong>Memória de banca:</strong> dispensa requerida por impedimento de força maior (Normativa 01/2026, art. 6º, §§ 3º e 4º), a ser decidida pelo Colegiado. Justificativa: "+esc(v("dispTxt"))+" A documentação comprobatória acompanha o pedido de defesa.</p>";
  h+="<div class='fim'><p class='dtl'><strong>Rio Branco, "+esc(fmtExt(dd))+"</strong></p>";
  h+="<div class='assin'><div>Assinatura do Discente</div><div>Assinatura do Orientador</div></div></div>";
  h+="</div></td></tr></tbody></table>";
  $("doc").innerHTML=h;
  var slug=function(s){return s.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"_").replace(/^_|_$/g,"");};
  document.title=slug(e.titulo.replace("SOLICITAÇÃO DE ","Solicitacao_de_"))+"_"+(mest?"Mestrado":"Doutorado")+"_"+slug(v("aluno")).slice(0,40);
}
function escala(){
  var w=$("sheetwrap"),d=$("doc");if(!w||!d)return;
  d.style.zoom=1;var disp=w.clientWidth-(window.innerWidth<=700?16:32);
  var larg=d.offsetWidth||794;
  d.style.zoom=Math.min(1,disp/larg);
}

/* ---------- eventos ---------- */
document.addEventListener("change",function(ev){
  var t=ev.target;
  if(t.name==="etapa"||t.name==="nivel"){atualizaEscolha();return;}
  if(t.id==="dispMem"){$("dispBox").hidden=!t.checked;conferir();return;}
});
$("f").addEventListener("input",function(ev){
  var t=ev.target,k=t.getAttribute&&t.getAttribute("data-k");
  if(t.classList.contains("inv")&&t.value.trim()){
    var kk=t.getAttribute&&t.getAttribute("data-k");
    if(kk==="cpf"||kk==="tel"||kk==="email"){
      var mm=st.membros[+t.closest(".membro").getAttribute("data-i")],msg2=msgCampo(kk,t.value,mm.semcpf);
      if(msg2){if(t.nextElementSibling&&t.nextElementSibling.classList.contains("err"))t.nextElementSibling.textContent=msg2;}else t.classList.remove("inv");
    }else t.classList.remove("inv");
  }
  if(k){
    var i=+t.closest(".membro").getAttribute("data-i"),m=st.membros[i];
    if(k==="semcpf"){m.semcpf=t.checked;var c=t.closest(".campo").querySelector("[data-k=cpf]");c.disabled=t.checked;if(t.checked){c.value="";m.cpf="";c.classList.remove("inv");}}
    else if(k==="memoria"){m.memoria=t.checked;}
    else{
      if(k==="cpf"){var pos=cpfMask(t.value);if(pos!==t.value)t.value=pos;}
      m[k]=t.value;
    }
    if(k==="funcao"){var lb=t.closest(".membro").querySelector(".memlab");if(lb){var vis=st.etapa==="def"&&m.funcao==="tit";lb.hidden=!vis;if(!vis){m.memoria=false;lb.querySelector("input").checked=false;}}}
    st.tocou=true;
    if(k==="funcao"||k==="vinc"||k==="inst"||k==="semcpf"||k==="cpf"||k==="nome"||k==="memoria")conferir();
  }else{conferir();}
});
$("f").addEventListener("focusout",function(ev){
  var t=ev.target;if(t.getAttribute&&t.getAttribute("data-k")==="tel"){var i=+t.closest(".membro").getAttribute("data-i");t.value=telFmt(t.value);st.membros[i].tel=t.value;}
});
$("f").addEventListener("click",function(ev){
  var rm=ev.target.getAttribute&&ev.target.getAttribute("data-rm");
  if(rm!==null&&rm!==undefined&&ev.target.tagName==="BUTTON"){
    st.membros.splice(+rm,1);st.tocou=true;renderMembros();conferir();
  }
});
$("addM").addEventListener("click",function(){
  if(st.membros.length>=10){return;}
  st.membros.push(novoMembro("tit"));st.tocou=true;renderMembros();conferir();
  var ult=document.querySelector(".membro:last-child input");if(ult)ult.focus();
});
$("chipMeet").addEventListener("click",function(){$("local").value="Via Google Meet (remota, síncrona)";$("local").classList.remove("inv");});
$("f").addEventListener("submit",function(ev){
  ev.preventDefault();
  var r=$("resumoErro");r.style.display="none";
  if(!st.etapa||!st.nivel){$("e_etapa").style.display=st.etapa?"none":"block";$("e_nivel").style.display=st.nivel?"none":"block";return;}
  var bad=validar();
  if(bad.length){
    r.textContent="Faltam ou precisam de correção "+bad.length+" campo(s), destacados em vermelho. Corrija e clique novamente.";
    r.style.display="block";
    bad[0].scrollIntoView({behavior:"smooth",block:"center"});if(bad[0].focus)bad[0].focus({preventScroll:true});
    return;
  }
  gerarDoc();st.gerou=true;
  $("txtTrab").textContent=st.nivel==="M"?"a dissertação":"a tese";
  $("resultado").style.display="block";escala();
  $("resultado").scrollIntoView({behavior:"smooth",block:"start"});
});
$("btnPrint").addEventListener("click",function(){window.print();});
$("btnVoltar").addEventListener("click",function(){$("s3").scrollIntoView({behavior:"smooth",block:"start"});});
window.addEventListener("resize",function(){if(st.gerou)escala();});
window.addEventListener("beforeprint",function(){if(st.gerou)$("doc").style.zoom=1;});
window.addEventListener("afterprint",function(){if(st.gerou)escala();});

$("docdata").value=hojeISO();
/* expõe para testes */
window.__t={st:st,conferir:conferir,cpfOk:cpfOk};
})();
