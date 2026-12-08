import { carregaPdfLib } from '../lib/pdflib.js';
let PL = null;
async function usaPdfLib() { if (!PL) PL = await carregaPdfLib(); }
import { LOGO_P_B64, LOGO_U_B64 } from '../generators/logos.js';
(function(){
"use strict";
var LOGO_P=LOGO_P_B64, LOGO_U=LOGO_U_B64;

var $=function(id){return document.getElementById(id);};
var st={nivel:null,pares:[],hist:[],outros:[],seq:1,url:null,url2:null,dirty:false,alvo:null};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}

/* ================== datas ================== */
var MESES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"],DS=["dom","seg","ter","qua","qui","sex","sáb"];
function hojeISO(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function fromT(t){var c=new Date(t);return{a:c.getUTCFullYear(),m:c.getUTCMonth()+1,d:c.getUTCDate(),t:t};}
function parseData(s){s=(s||"").trim();var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);if(!m)return null;var a=+m[1],me=+m[2],d=+m[3];if(a<1990||a>2100)return null;var t=Date.UTC(a,me-1,d),c=new Date(t);if(c.getUTCFullYear()!==a||c.getUTCMonth()!==me-1||c.getUTCDate()!==d)return null;return{a:a,m:me,d:d,t:t};}
function fmtBR(p){return String(p.d).padStart(2,"0")+"/"+String(p.m).padStart(2,"0")+"/"+p.a;}
function fmtBRs(p){return fmtBR(p)+" ("+DS[new Date(p.t).getUTCDay()]+")";}
function fmtExt(p){return p.d+" de "+MESES[p.m-1]+" de "+p.a;}
function fmtTam(b){return b>=1048576?(b/1048576).toFixed(1).replace(".",",")+" MB":Math.max(1,Math.round(b/1024))+" KB";}
function addDays(p,n){return fromT(p.t+n*86400000);}
function addMonths(p,n){var idx=p.a*12+(p.m-1)+n,a=Math.floor(idx/12),m=idx-a*12,ult=new Date(Date.UTC(a,m+1,0)).getUTCDate();return fromT(Date.UTC(a,m,Math.min(p.d,ult)));}
function diffDias(a,b){return Math.round((b.t-a.t)/864e5);}
function dur(a,b){var m=(b.a-a.a)*12+(b.m-a.m);if(addMonths(a,m).t>b.t)m--;if(m<0)m=0;return{m:m,d:diffDias(addMonths(a,m),b)};}
function fmtDur(x){var s=[];if(x.m)s.push(x.m+(x.m===1?" mês":" meses"));if(x.d)s.push(x.d+(x.d===1?" dia":" dias"));return s.join(" e ")||"0 dia";}
function pl(n,u,us){return n+" "+(n===1?u:us);}



/* ================== regras ================== */
/* Art. 54, §§ 1º e 2º: Mestrado até 12 créditos, conclusão há no máximo 4 anos; Doutorado até 19 créditos (limite adotado pelo Programa), 6 anos.
   Art. 39, § 2º: créditos de aluno especial têm validade de 2 anos. Conceito A ou B: exigência do requerimento do Programa. */
var LIM={M:{cr:12,anos:4},D:{cr:19,anos:6}};
/* Lista de apoio (currículos SIGAA: Mestrado emitido em 23/01/2026; Doutorado em 05/05/2025). Nome, créditos, C.H. */
var CAT={
M:[["Fisioterapia Aplicada à Clínica Veterinária",2,30],["Tópicos Especiais II",2,30],["Tópicos Especiais III",3,45],["Produção Sustentável de Aves Voltada para Amazônia Ocidental",3,45],["Técnicas Moleculares Aplicadas à Sanidade e Produção Animal Sustentável",3,45],["Ambiência e Bioclimatologia Aplicada à Produção Animal em Clima Tropical",3,45],["Melhoramento Genético Animal",3,45],["Criação de Espécies não Convencionais na Amazônia Ocidental",2,30],["Tópicos Especiais em Sanidade e/ou Produção Animal",1,15],["Ferramentas Morfológicas Aplicadas à Pesquisa em Sanidade e Produção",3,45],["Introdução à Genética da Conservação",3,45],["Técnicas Avançadas em Nutrição de Monogástricos Adaptada à Amazônia Ocidental",3,45],["Análise de Alimentos na Nutrição Animal Sustentável",2,30],["Produção de Bovinos a Pasto na Amazônia Ocidental",2,30],["Detecção e Controle de Enfermidades em Populações Animais",2,30],["Aspectos Teóricos e Práticos da Produção de Embriões Bovinos",3,45],["Nutrição e Reprodução Animal",3,45],["Meliponicultura Avançada",2,30],["Biologia, Manejo e Conservação de Quelônios",2,30],["Tópicos Especiais em Sanidade e Produção Animal IV",4,60],["Bem-estar e Uso de Animais em Pesquisa",2,30],["Estatística não Paramétrica e Modelos Lineares Aplicados à Pesquisa",3,45],["Crescimento e Desenvolvimento em Clima Equatorial Úmido",2,30],["Ferramentas Tecnológicas Aplicadas ao Ensino e à Pesquisa Biológica",3,45],["Método de Pesquisa e Nutrição Animal Adaptados ao Bioma Amazônico",3,45],["Metabolismo Geral na Nutrição Animal",3,45],["Sanidade e Produção de Peixes Tropicais/Comerciais",3,45],["Eficiência Reprodutiva de Animais de Produção e Tópicos Especiais da Reprodução de Animais não Convencionais",3,45],["Biologia e Criação de Abelhas sem Ferrão Aplicados ao Desenvolvimento Sustentável na Amazônia",3,45],["Leishmanioses e sua Relevância na Amazônia Ocidental",2,30],["Diagnóstico Laboratorial das Infecções Atreladas à Região Fronteiriça",2,30],["Produção de Bovinos de Corte na Amazônia Ocidental",2,30],["Tópicos Especiais I",1,15],["Tópicos Especiais IV",2,30],["Tópicos Especiais V",1,15],["Tópicos Especiais VI",1,15],["Tópicos Especiais VII",2,30],["Ciência da Carne, Classificação e Tipificação de Carcaças",2,30],["Virologia Básica",2,30],["Técnicas Laboratoriais de Diagnóstico Microbiológico",2,30],["Tópicos Especiais sobre Afecções Gastrintestinais em Equinos",1,15],["Ferramentas de Gestão Aplicada à Bovinocultura",3,45],["Interdisciplinar I",6,90],["Interdisciplinar II",12,180],["Interdisciplinar III",12,180],["Elaboração e Avaliação de Projetos de Produção Animal",2,30],["Biologia Molecular",2,30],["Interdisciplinar IV",2,30],["Interdisciplinar V",1,15],["Interdisciplinar VI",5,75],["Interdisciplinar VII",10,150],["Dermatologia de Pequenos Animais",2,30],["Tópicos Especiais em Medicina Interna de Equídeos",3,45]],
D:[["Dermatologia de Pequenos Animais",2,30],["Método de Pesquisa e Nutrição Animal Adaptados ao Bioma Amazônico",3,45],["Produção de Espécies de Peixes Tropicais Comerciais",3,45],["Eficiência Reprodutiva de Animais de Produção e Tópicos Especiais da Reprodução de Animais não Convencionais",3,45],["Tópicos Especiais em Sanidade e Produção Animal VI",3,45],["Tópicos Especiais em Sanidade e Produção Animal VII",2,30],["Tópicos Especiais em Sanidade e Produção Animal V",1,15],["Ferramentas Tecnológicas Aplicadas ao Ensino e à Pesquisa Biológica",2,30],["Metabolismo Geral na Nutrição Animal",3,45],["Ciência da Carne, Classificação e Tipificação de Carcaças",2,30],["Fisioterapia Aplicada à Clínica Veterinária",2,30],["Produção Sustentável de Aves Voltada para Amazônia Ocidental",3,45],["Técnicas Moleculares Aplicadas à Sanidade e Produção Animal Sustentável",3,45],["Ambiência e Bioclimatologia Aplicada à Produção Animal em Clima Tropical",3,45],["Melhoramento Genético Animal",3,45],["Criação de Espécies não Convencionais na Amazônia Ocidental",2,30],["Tópicos Especiais em Sanidade e/ou Produção Animal",1,15],["Introdução à Genética da Conservação",3,45],["Técnicas Avançadas em Nutrição de Monogástricos Adaptada à Amazônia Ocidental",3,45],["Análise de Alimentos na Nutrição Animal Sustentável",2,30],["Produção de Bovinos a Pasto na Amazônia Ocidental",2,30],["Detecção e Controle de Enfermidades em Populações Animais",2,30],["Aspectos Teóricos e Práticos da Produção de Embriões Bovinos",3,45],["Nutrição e Reprodução Animal",2,30],["Meliponicultura Avançada",2,30],["Biologia, Manejo e Conservação de Quelônios",2,30],["Tópicos Especiais em Sanidade e Produção Animal IV",4,60],["Tópicos Especiais I",1,15],["Tópicos Especiais II",1,15],["Tópicos Especiais III",2,30],["Virologia Básica",2,30],["Técnicas Laboratoriais de Diagnóstico Microbiológico",2,30],["Tópicos Especiais sobre Afecções Gastrintestinais em Equinos",1,15],["Ferramentas de Gestão Aplicada à Bovinocultura",3,45],["Interdisciplinar I",6,90],["Interdisciplinar II",12,180],["Interdisciplinar III",12,180],["Elaboração e Avaliação de Projetos de Produção Animal",2,30],["Biologia Molecular",2,30],["Interdisciplinar IV",2,30],["Interdisciplinar V",1,15],["Interdisciplinar VI",5,75],["Interdisciplinar VII",10,150],["Tópicos Especiais em Medicina Interna de Equídeos",3,45]]
};
function norm(s){return String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\s+/g," ").trim();}
function achaCat(nome){var n=norm(nome),L=CAT[st.nivel]||[];for(var i=0;i<L.length;i++)if(norm(L[i][0])===n)return L[i];return null;}
function num(v){var x=parseFloat(String(v||"").replace(",","."));return isFinite(x)?x:0;}
function origem(){return document.querySelector("input[name=orig]:checked").value;}
function especial(){return origem()==="E";}

/* ================== arquivos ================== */
function ehPdf(f){return /\.pdf$/i.test(f.name)||f.type==="application/pdf";}
function ehImg(f){return /^image\//.test(f.type)||/\.(jpe?g|png|gif|bmp|webp)$/i.test(f.name);}
function lista(g){if(g==="hist")return st.hist;if(g==="out")return st.outros;var m=/^em:(\d+)$/.exec(g);if(m){var p=st.pares.filter(function(x){return x.id===+m[1];})[0];return p?p.ementas:null;}return null;}
async function anexar(files,g){
  var L=lista(g),msg=[];if(!L)return;$("aMsg").textContent="Lendo os arquivos…";
  for(var i=0;i<files.length;i++){
    var f=files[i];
    try{
      var rec={id:st.seq++,file:f,name:f.name,size:f.size,desc:g==="hist"?"Histórico escolar":g==="out"?"Documento complementar":""};
      if(ehPdf(f)){rec.kind="pdf";await usaPdfLib();var doc=await PL.PDFDocument.load(await f.arrayBuffer(),{updateMetadata:false});rec.pages=doc.getPageCount();}
      else if(ehImg(f)){rec.kind="img";rec.pages=1;var bm=await createImageBitmap(f);bm.close&&bm.close();}
      else throw new Error("formato não aceito (envie PDF, JPG ou PNG)");
      L.push(rec);st.dirty=true;
    }catch(e){
      var m=String(e&&e.message||e);
      if(/encrypt/i.test(m))m="PDF protegido por senha. Abra-o e salve uma cópia sem proteção (Imprimir > Salvar como PDF)";
      else if(/Failed to parse|Invalid|No PDF header|trailer|Expected/i.test(m)&&ehPdf(f))m="o PDF parece estar danificado ou em formato não suportado. Tente abri-lo e salvá-lo de novo como PDF";
      else if(ehImg(f)&&!/formato/.test(m))m="não foi possível ler a imagem (HEIC não é aceito; converta para JPG ou PNG)";
      msg.push("“"+f.name+"”: "+m+".");
    }
  }
  $("aMsg").innerHTML=msg.map(esc).join("<br>");desenha();conferir();
}
function filesHtml(L,g,editavel){
  return L.map(function(f,i){
    return "<li data-g='"+g+"' data-j='"+i+"'><div class='l1'><span class='nm'>"+esc(f.name)+"</span><span class='bt'><button type='button' class='btn mini' data-f='up' "+(i===0?"disabled":"")+" aria-label='Mover para cima'>↑</button><button type='button' class='btn mini' data-f='down' "+(i===L.length-1?"disabled":"")+" aria-label='Mover para baixo'>↓</button><button type='button' class='btn mini perigo' data-f='del'>Remover</button></span></div><small>"+(f.kind==="pdf"?f.pages+" página(s)":"imagem (1 página)")+" · "+fmtTam(f.size)+"</small>"+
    (editavel?"<br><label for='fd"+f.id+"' style='font-size:.85rem;margin-top:4px'>Que documento é este?</label><input type='text' id='fd"+f.id+"' data-f='desc' value='"+esc(f.desc)+"' maxlength='120'>":"")+"</li>";
  }).join("");
}
document.addEventListener("click",function(ev){
  var a=ev.target.closest("[data-add]");
  if(a){st.alvo=a.getAttribute("data-add");$("aFile").value="";$("aFile").click();return;}
  var b=ev.target.closest("button[data-f]");if(!b||b.disabled)return;
  var li=b.closest("li"),g=li.getAttribute("data-g"),j=+li.getAttribute("data-j"),k=b.getAttribute("data-f"),A=lista(g);if(!A)return;
  if(k==="del")A.splice(j,1);else if(k==="up"&&j>0){var t=A[j];A[j]=A[j-1];A[j-1]=t;}else if(k==="down"&&j<A.length-1){var t2=A[j];A[j]=A[j+1];A[j+1]=t2;}
  desenha();conferir();
});
document.addEventListener("input",function(ev){var t=ev.target;if(t.getAttribute&&t.getAttribute("data-f")==="desc"){var li=t.closest("li"),A=lista(li.getAttribute("data-g"));if(A)A[+li.getAttribute("data-j")].desc=t.value;}});
$("aFile").addEventListener("change",function(){if(this.files&&this.files.length&&st.alvo)anexar(Array.prototype.slice.call(this.files),st.alvo);});

/* ================== fichas ================== */
function novoPar(){return{id:st.seq++,oNome:"",oCr:"",oCh:"",conc:"",freq:"",oData:"",dNome:"",dCr:"",dCh:"",just:"",ementas:[],emOutra:false};}
function parHtml(p,i){
  var o=origem(),esp=o!=="O",h="<li class='par' data-id='"+p.id+"'><div class='topo'><b>Disciplina "+(i+1)+"</b><button type='button' class='btn mini perigo' data-a='delpar'>Remover</button></div>";
  h+="<div class='grid2'><div class='campo'><label>Disciplina cursada ("+(o==="E"?"no PPGCIAM, como aluno especial":o==="P"?"no Mestrado do PPGCIAM":"no programa de origem")+")<input type='text' data-k='oNome' value='"+esc(p.oNome)+"'></label></div><div class='campo'><label>Disciplina pretendida no PPGCIAM (optativa)<input type='text' data-k='dNome' list='dlOpt' value='"+esc(p.dNome)+"'></label></div></div>";
  h+="<div class='grid3'><div class='campo'><label>Créditos (cursada)<input type='text' inputmode='decimal' data-k='oCr' value='"+esc(p.oCr)+"'></label></div><div class='campo'><label>Carga horária (h) (cursada)<input type='text' inputmode='numeric' data-k='oCh' value='"+esc(p.oCh)+"'></label></div><div class='campo'><label>Conceito<select data-k='conc'>"+["","A","B","C","D","Aprovado"].map(function(c){return "<option value='"+c+"'"+(p.conc===c?" selected":"")+">"+(c||"Escolha…")+"</option>";}).join("")+"</select></label></div></div>";
  h+="<div class='grid3'><div class='campo'><label>Frequência (%) <span class='dica' style='display:inline'>(se constar)</span><input type='text' inputmode='numeric' data-k='freq' value='"+esc(p.freq)+"'></label></div><div class='campo'><label>Data de conclusão<input type='date' data-k='oData' value='"+esc(p.oData)+"'></label></div><div></div></div>";
  h+="<div class='grid3'><div class='campo'><label>Créditos (pretendida)<input type='text' inputmode='decimal' data-k='dCr' value='"+esc(p.dCr)+"'></label></div><div class='campo'><label>Carga horária (h) (pretendida)<input type='text' inputmode='numeric' data-k='dCh' value='"+esc(p.dCh)+"'></label></div><div></div></div>";
  h+="<div class='campo'><label>Correspondência de conteúdo <span class='dica' style='display:inline'>(opcional: o que a disciplina cursada tem em comum com a pretendida)</span><textarea data-k='just' rows='2'>"+esc(p.just)+"</textarea></label></div>";
  h+="<div class='sub'><span class='lbl'>Ementa da disciplina cursada"+(esp?" <span class='tag p'>opcional</span>":"")+"</span><div class='acoes' style='margin-top:6px'><button type='button' class='btn' data-add='em:"+p.id+"'>+ Anexar ementa</button></div><ul class='alist'>"+filesHtml(p.ementas,"em:"+p.id,false)+"</ul><label class='chk hl'><input type='checkbox' data-k='emOutra'"+(p.emOutra?" checked":"")+"><span>A ementa desta disciplina está no arquivo anexado em outra ficha</span></label></div></li>";
  return h;
}
function desenha(){
  $("listaPares").innerHTML=st.pares.map(parHtml).join("");
  $("lHist").innerHTML=filesHtml(st.hist,"hist",true);
  $("lOut").innerHTML=filesHtml(st.outros,"out",true);
}
function parDe(el){var li=el.closest(".par");return li?st.pares.filter(function(p){return p.id===+li.getAttribute("data-id");})[0]:null;}
$("listaPares").addEventListener("input",function(ev){var t=ev.target,k=t.getAttribute("data-k"),p=parDe(t);if(!k||!p)return;p[k]=t.type==="checkbox"?t.checked:t.value;t.classList.remove("inv");st.dirty=true;conferir();});
$("listaPares").addEventListener("change",function(ev){
  var t=ev.target,k=t.getAttribute("data-k"),p=parDe(t);if(!k||!p)return;
  if(k==="dNome"){var c=achaCat(t.value);if(c){var li=t.closest(".par");if(!p.dCr){p.dCr=String(c[1]);li.querySelector("[data-k=dCr]").value=p.dCr;}if(!p.dCh){p.dCh=String(c[2]);li.querySelector("[data-k=dCh]").value=p.dCh;}}}
  if(k==="conc"){p.conc=t.value;}
  conferir();
});
$("listaPares").addEventListener("click",function(ev){var b=ev.target.closest("[data-a=delpar]");if(!b)return;var p=parDe(b);if(p&&(p.oNome||p.ementas.length)&&!confirm("Remover esta disciplina e as ementas anexadas a ela?"))return;st.pares=st.pares.filter(function(x){return x!==p;});desenha();conferir();});
$("btnAddPar").addEventListener("click",function(){st.pares.push(novoPar());desenha();conferir();var l=$("listaPares").querySelectorAll("li.par");var e=l[l.length-1].querySelector("input");e&&e.focus();});

/* ================== conferência ================== */
function conferir(){
  var it=[],err=0,add=function(t,m){it.push({t:t,m:m});if(t==="err")err++;};
  var n=st.nivel;if(!n){return{it:it,err:0};}
  var L=LIM[n],o=origem(),esp=(o==="E"),dp=parseData($("docdata").value);
  var soma=0,usados={};
  st.pares.forEach(function(p,i){
    var r="Disciplina "+(i+1)+(p.oNome?" ("+p.oNome+")":"");
    soma+=num(p.dCr);
    var oc=num(p.oCh),dc=num(p.dCh);
    if(oc&&dc&&oc<dc)add("warn",r+": a carga horária da disciplina cursada ("+oc+" h) é menor que a da pretendida ("+dc+" h). O Regimento exige carga horária igual ou superior (Art. 54, § 2º).");
    if(!esp&&p.conc&&p.conc!=="A"&&p.conc!=="B")add("warn",r+": o requerimento do Programa exige conceito A ou B.");
    var od=parseData(p.oData);
    if(od&&dp){
      if(od.t>dp.t)add("warn",r+": a data de conclusão é posterior à data do pedido.");
      else{var anos=esp?2:L.anos;if(addMonths(od,anos*12).t<dp.t)add("warn",r+": concluída há mais de "+anos+" anos da data do pedido ("+(esp?"validade de 2 anos para disciplinas de aluno especial, Art. 39, § 2º":"limite de "+L.anos+" anos, Art. 54, § 1º")+").");}
    }
    var k=norm(p.dNome);if(k){if(usados[k])add("warn",r+": a disciplina pretendida já aparece em outra ficha.");usados[k]=1;}
    if(o==="O"&&!p.ementas.length&&!p.emOutra)add("warn",r+": falta a ementa da disciplina cursada. Ela é documento obrigatório do pedido.");
  });
  var ja=num($("jaApr").value),tot=soma+ja;
  if(st.pares.length){
    if(tot>L.cr)add("warn","Total de créditos pretendidos"+(ja?" (com "+ja+" já aproveitados)":"")+": "+tot+", acima do limite de "+L.cr+" créditos do "+(n==="M"?"Mestrado":"Doutorado")+".");
    else add("ok","Créditos pretendidos: "+tot+" de, no máximo, "+L.cr+".");
  }
  if(o==="O"&&!st.hist.length)add("warn","Falta o histórico escolar ou a declaração da coordenação do programa de origem, com conceito e frequência.");
  if(!$("pert").value.trim())add("info","Preencha a pertinência da(s) disciplina(s) para a sua formação e pesquisa; o Colegiado a considera na análise.");
  if(!st.pares.length)add("info","Adicione ao menos uma disciplina.");
  if(!it.length)add("ok","Nenhuma inconsistência encontrada nos dados informados.");
  var ic={ok:"✓",warn:"!",info:"i",err:"×"};
  $("avisos").innerHTML=it.map(function(x){return "<li class='"+(x.t==="err"?"err2 warn":x.t)+"'><span class='ic'>"+ic[x.t]+"</span><span>"+esc(x.m)+"</span></li>";}).join("");
  return{it:it,err:err};
}

/* ================== interação ================== */
function mostra(){
  ["s2","s3","s4","s5","s6"].forEach(function(id){$(id).hidden=false;});
  var o=origem();$("boxProg").hidden=(o!=="O");$("s3").hidden=(o==="E");
  $("optP").hidden=(st.nivel!=="D");
  $("h3t").textContent=o==="P"?"Histórico escolar do Mestrado (opcional)":"Histórico escolar";
  $("h3p2").innerHTML=o==="P"?"Como o Mestrado foi cursado no PPGCIAM, o histórico é <strong>opcional</strong>: anexe-o se quiser agilizar a análise. O conceito para aproveitamento deve ser <strong>A ou B</strong>.":"Anexe o <strong>histórico escolar</strong> ou a <strong>declaração da coordenação</strong> do programa de origem, com o <strong>conceito</strong> e a <strong>frequência</strong> de cada disciplina. O conceito para aproveitamento deve ser <strong>A ou B</strong>. Um mesmo histórico serve para várias disciplinas. PDF ou imagem (JPG, PNG).";
  $("dlOpt").innerHTML=(CAT[st.nivel]||[]).map(function(c){return "<option value='"+esc(c[0])+"'>"+c[1]+" cr. / "+c[2]+" h</option>";}).join("");
  if(!st.pares.length)st.pares.push(novoPar());
  desenha();conferir();
}
document.addEventListener("change",function(ev){
  var x=ev.target;
  if(x.name==="nivel"){st.nivel=x.value;if(st.nivel!=="D"&&origem()==="P")document.querySelector("input[name=orig][value=O]").checked=true;mostra();return;}
  if(x.name==="orig"){mostra();return;}
  if(x.id==="chkOri"||x.id==="optNum")return;
  st.dirty=true;if(st.nivel)conferir();
});
["nome","orient","docdata","progOrig","pert","jaApr"].forEach(function(id){$(id).addEventListener("input",function(){this.classList.remove("inv");st.dirty=true;if(st.nivel)conferir();});});
$("docdata").value=hojeISO();
window.addEventListener("beforeunload",function(e){if(st.dirty&&!st.url){e.preventDefault();e.returnValue="";}});

/* ================== PDF ================== */
function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
function pausa(){return new Promise(function(r){setTimeout(r,0);});}
function setProg(p,t){$("prog").hidden=false;$("prog").value=p;$("statusGer").textContent=t||"";}
function limpaTexto(s,font){
  s=String(s==null?"":s).normalize("NFC").replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,"-").replace(/\s+/g," ").trim();
  var out="";
  for(var ch of s){try{font.encodeText(ch);out+=ch;}catch(e){var b=ch.normalize("NFD").replace(/[̀-ͯ]/g,"");try{font.encodeText(b);out+=b;}catch(e2){out+="?";}}}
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



function montaDoc(C){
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
    var pad=3.5,lhh=11,sz=8.4,maxL=1,L=cells.map(function(c){var f=c.bold?fB:fR,ls=quebra(S(c.t),f,sz,c.w-2*pad);maxL=Math.max(maxL,ls.length);return ls;});
    var h=maxL*lhh+2*pad-1;if(!isHead)garante(h);
    var x=ML;
    cells.forEach(function(c,i){
      ops.push({t:"rect",x:x,y:y-h,w:c.w,h:h,fill:c.fill||null,stroke:true});
      var f=c.bold?fB:fR,yy=y-pad-sz+1;
      L[i].forEach(function(l){var xx=x+pad;if(c.align==="c")xx=x+(c.w-f.widthOfTextAtSize(l,sz))/2;ops.push({t:"txt",s:l,x:xx,y:yy,size:sz,font:f});yy-=lhh;});
      x+=c.w;
    });
    y-=h;
  }
  function titulo(t){var s=S(t),h=18;garante(h+30);ops.push({t:"rect",x:ML,y:y-h,w:CW,h:h,fill:.85,stroke:true});var w=fB.widthOfTextAtSize(s,10.5);ops.push({t:"txt",s:s,x:(PW-w)/2,y:y-13,size:10.5,font:fB});y-=h;}
  function paragrafo(t,sz,font,gap){sz=sz||10;font=font||fR;String(t).split(/\n+/).forEach(function(par){var ls=quebra(S(par),font,sz,CW);ls.forEach(function(l){garante(sz+4);ops.push({t:"txt",s:l,x:ML,y:y-sz,size:sz,font:font});y-=sz+3.6;});y-=(gap==null?4:gap);});}
  function assin(x1,x2,nome,papel){garante(60);y-=34;ops.push({t:"line",x1:x1,y1:y,x2:x2,y2:y,w:.6});
    [[nome,fB],[papel,fR]].forEach(function(p){var s=S(p[0]),w=p[1].widthOfTextAtSize(s,9);ops.push({t:"txt",s:s,x:(x1+x2-w)/2,y:y-11,size:9,font:p[1]});y-=11;});y-=6;}
  var d=C.d,lw=130,vw=CW-lw;
  nova();
  titulo("REQUERIMENTO DE APROVEITAMENTO DE CRÉDITOS EM DISCIPLINAS");y-=8;
  paragrafo("À Coordenação do Programa de Pós-Graduação em Ciência Animal na Amazônia (PPGCIAM/Ufac)\nAo Colegiado do Programa",10,fB,2);y-=4;
  d.id.forEach(function(r){linha([{w:lw,t:r[0],bold:true,fill:.94},{w:vw,t:r[1]}]);});
  y-=10;
  paragrafo(d.intro);
  titulo("DISCIPLINAS");
  var w=[108,24,28,40,50,108,24,28];var rest=CW-w.reduce(function(a,b){return a+b;},0);
  var H=function(t,wd,al){return{w:wd,t:t,bold:true,fill:.94,align:al||"c"};};
  tbl={head:[H("Disciplina cursada",w[0],"l"),H("Cr.",w[1]),H("C.H.",w[2]),H("Conc. / freq.",w[3]),H("Conclusão",w[4]),H("Disciplina pretendida (optativa)",w[5],"l"),H("Cr.",w[6]),H("C.H.",w[7]),H("Parecer do Colegiado",rest)]};
  linha(tbl.head,true);
  d.pares.forEach(function(p){linha([{w:w[0],t:p.oNome},{w:w[1],t:p.oCr,align:"c"},{w:w[2],t:p.oCh,align:"c"},{w:w[3],t:p.conc+(p.freq?" / "+p.freq+"%":""),align:"c"},{w:w[4],t:p.oData,align:"c"},{w:w[5],t:p.dNome},{w:w[6],t:p.dCr,align:"c"},{w:w[7],t:p.dCh,align:"c"},{w:rest,t:"( ) Deferido ( ) Indeferido"}]);});
  tbl=null;y-=6;
  paragrafo(d.resumo,9,fR,6);
  var temJ=d.pares.some(function(p){return p.just;});
  if(temJ||d.pert){
    titulo("CORRESPONDÊNCIA DE CONTEÚDO E PERTINÊNCIA");y-=8;
    d.pares.forEach(function(p,i){if(p.just)paragrafo((i+1)+". "+p.oNome+" - "+p.just,9.5,fR,3);});
    if(d.pert){paragrafo("Pertinência para a formação e a pesquisa: "+d.pert,9.5,fR,6);}
  }
  if(C.anexos.length){
    titulo("RELAÇÃO DOS DOCUMENTOS ANEXOS");
    var a1=38,a3=110,a2=CW-a1-a3;
    tbl={head:[H("Item",a1),H("Documento (arquivo)",a2,"l"),H("Páginas do anexo",a3)]};
    linha(tbl.head,true);
    C.anexos.forEach(function(a,i){linha([{w:a1,t:String(i+1),align:"c"},{w:a2,t:a.desc+" ("+a.name+")"},{w:a3,t:a.pag,align:"c"}]);});
    tbl=null;y-=4;
    paragrafo("Total: "+C.totalAnexo+" página(s) de anexos, numeradas de forma própria (Anexo - pág. x de "+C.totalAnexo+").",8.5,fR,8);
  }
  garante(150);
  paragrafo("Termos em que pede deferimento.",10,fR,6);
  paragrafo("Rio Branco - AC, "+d.doc+".",10,fR,2);
  assin(ML+60,PW-ML-60,d.nome,"Discente");
  y-=8;garante(170);titulo("ANUÊNCIA DO(A) ORIENTADOR(A)");y-=8;
  paragrafo("Declaro estar ciente e de acordo com o pedido de aproveitamento de créditos acima.",10);
  assin(ML+60,PW-ML-60,d.orient,"Orientador(a)");
  return pages;
}

function rotulaCarimbo(page,txt,font){
  var cb=page.getCropBox?page.getCropBox():page.getMediaBox();
  var rot=((page.getRotation().angle%360)+360)%360,size=8,m=14,w=font.widthOfTextAtSize(txt,size),W=cb.width,H=cb.height,x,y,r;
  if(rot===0){x=W-m-w;y=m;r=0;}else if(rot===90){x=W-m;y=H-m-w;r=90;}else if(rot===180){x=m+w;y=H-m;r=180;}else{x=m;y=m+w;r=270;}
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



function validaTudo(){
  var bad=[],esp=(origem()!=="O");
  var chk=function(el,ok){if(typeof el==="string")el=$(el);el.classList.toggle("inv",!ok);if(!ok)bad.push(el);return ok;};
  chk("nome",!!$("nome").value.trim());chk("orient",!!$("orient").value.trim());chk("docdata",!!parseData($("docdata").value));
  if(!esp)chk("progOrig",!!$("progOrig").value.trim());
  if(!st.pares.length)bad.push($("btnAddPar"));
  st.pares.forEach(function(p){
    var li=document.querySelector(".par[data-id='"+p.id+"']");if(!li)return;
    var q=function(k){return li.querySelector("[data-k="+k+"]");};
    chk(q("oNome"),!!p.oNome.trim());chk(q("dNome"),!!p.dNome.trim());
    chk(q("oCr"),num(p.oCr)>0);chk(q("oCh"),num(p.oCh)>0);chk(q("dCr"),num(p.dCr)>0);chk(q("dCh"),num(p.dCh)>0);
    chk(q("conc"),!!p.conc);chk(q("oData"),!!parseData(p.oData));
  });
  var ok=$("chkOri").checked;$("erroOri").style.display=ok?"none":"block";if(!ok)bad.push($("chkOri"));
  return bad;
}

async function gerar(){
  var c=conferir(),bad=validaTudo(),r=$("resumoErro");r.style.display="none";
  if(bad.length){r.textContent="Para gerar: preencha os campos destacados em vermelho (em cada ficha, todos os campos de disciplina, créditos, carga horária, conceito e data de conclusão são obrigatórios).";r.style.display="block";bad[0].scrollIntoView({behavior:"smooth",block:"center"});return;}
  $("btnGerar").disabled=true;$("resultado").style.display="none";
  if(st.url){URL.revokeObjectURL(st.url);st.url=null;}if(st.url2){URL.revokeObjectURL(st.url2);st.url2=null;}
  try{
    setProg(4,"Preparando…");await pausa();
    await usaPdfLib();
    var out=await PL.PDFDocument.create();
    var fR=await out.embedFont(PL.StandardFonts.Helvetica),fB=await out.embedFont(PL.StandardFonts.HelveticaBold);
    var iP=await out.embedJpg(b64(LOGO_P)),iU=await out.embedJpg(b64(LOGO_U));
    var n=st.nivel,o=origem(),esp=(o==="E"),dp=parseData($("docdata").value),L=LIM[n],curso=n==="M"?"Mestrado":"Doutorado";
    var id=[["Discente",$("nome").value.trim()]];
    if($("matric").value.trim())id.push(["Matrícula institucional",$("matric").value.trim()]);
    id.push(["Curso",curso],["Orientador(a)",$("orient").value.trim()]);
    if($("email").value.trim())id.push(["E-mail",$("email").value.trim()]);
    if($("fone").value.trim())id.push(["Telefone",$("fone").value.trim()]);
    id.push(["Origem das disciplinas",o==="E"?"Disciplinas cursadas como aluno especial no PPGCIAM":o==="P"?"Curso de Mestrado cursado no PPGCIAM":$("progOrig").value.trim()+($("inst").value.trim()?" - "+$("inst").value.trim():"")]);
    id.push(["Data do pedido",fmtBR(dp)]);
    var pares=st.pares.map(function(p){return{oNome:p.oNome.trim(),oCr:String(p.oCr).trim(),oCh:String(p.oCh).trim(),conc:p.conc,freq:String(p.freq).trim(),oData:fmtBR(parseData(p.oData)),dNome:p.dNome.trim(),dCr:String(p.dCr).trim(),dCh:String(p.dCh).trim(),just:p.just.trim()};});
    var soma=st.pares.reduce(function(a,p){return a+num(p.dCr);},0),ja=num($("jaApr").value);
    var intro=o==="P"?"O(a) discente acima identificado(a) vem requerer, nos termos do Regimento Interno do Programa e da Normativa do Programa, o aproveitamento dos créditos das disciplinas abaixo, cursadas no curso de Mestrado do próprio PPGCIAM, que serão registradas como disciplinas optativas do curso de "+curso+".":o==="E"?"O(a) discente acima identificado(a) vem requerer, nos termos do Art. 39, §§ 1º e 2º, do Regimento Interno do Programa e da Normativa do Programa, o aproveitamento dos créditos das disciplinas abaixo, cursadas como aluno especial no PPGCIAM, que serão registradas como disciplinas optativas do curso de "+curso+".":"O(a) discente acima identificado(a) vem requerer, nos termos do Art. 54, §§ 1º e 2º, do Regimento Interno do Programa e da Normativa do Programa, o aproveitamento dos créditos das disciplinas abaixo, cursadas em programa de pós-graduação stricto sensu, que serão registradas como disciplinas optativas do curso de "+curso+", apresentando o histórico escolar e as ementas anexos.";
    var resumo="Total de créditos pretendidos: "+soma+(ja?" (mais "+ja+" já aproveitados anteriormente)":"")+". Limite do curso: "+L.cr+" créditos. Os créditos e a carga horária foram informados pelo(a) discente; a conferência e a decisão competem ao Colegiado.";
    var anx=[];
    st.hist.forEach(function(f){anx.push({f:f,desc:f.desc.trim()||"Histórico escolar",name:f.name,pages:f.pages,pag:""});});
    st.pares.forEach(function(p,i){p.ementas.forEach(function(f){anx.push({f:f,desc:"Ementa - "+(p.oNome.trim()||("disciplina "+(i+1))),name:f.name,pages:f.pages,pag:""});});});
    st.outros.forEach(function(f){anx.push({f:f,desc:f.desc.trim()||"Documento complementar",name:f.name,pages:f.pages,pag:""});});
    var p0=1;anx.forEach(function(a){a.pag=a.pages>1?p0+" a "+(p0+a.pages-1):String(p0);p0+=a.pages;});
    var totA=p0-1;
    var d={nome:$("nome").value.trim(),orient:$("orient").value.trim(),doc:fmtExt(dp),id:id,intro:intro,pares:pares,resumo:resumo,pert:$("pert").value.trim()};
    var lay=montaDoc({fR:fR,fB:fB,lP:{img:iP,w:iP.width,h:iP.height},lU:{img:iU,w:iU.width,h:iU.height},d:d,anexos:anx,totalAnexo:totA});
    var nReq=lay.length;
    lay.forEach(function(ops){
      var pg=out.addPage([PW,PH]);
      ops.forEach(function(o){
        if(o.t==="txt")pg.drawText(o.s,{x:o.x,y:o.y,size:o.size,font:o.font,color:PL.rgb(0,0,0)});
        else if(o.t==="rect")pg.drawRectangle({x:o.x,y:o.y,width:o.w,height:o.h,color:o.fill!=null?PL.rgb(o.fill,o.fill,o.fill):undefined,borderColor:o.stroke?PL.rgb(.35,.35,.35):undefined,borderWidth:o.stroke?.5:0});
        else if(o.t==="line")pg.drawLine({start:{x:o.x1,y:o.y1},end:{x:o.x2,y:o.y2},thickness:o.w,color:PL.rgb(.2,.2,.2)});
        else if(o.t==="img")pg.drawImage(o.img,{x:o.x,y:o.y,width:o.w,height:o.h});
      });
    });
    for(var i=0;i<anx.length;i++){
      var a=anx[i];setProg(10+Math.round(75*i/anx.length),"Juntando "+(i+1)+" de "+anx.length+": "+a.name);await pausa();
      var antes=out.getPageCount();
      if(a.f.kind==="pdf"){var src=await PL.PDFDocument.load(await a.f.file.arrayBuffer(),{updateMetadata:false});var cps=await out.copyPages(src,src.getPageIndices());cps.forEach(function(cp){out.addPage(cp);});}
      else await imgParaPagina(out,a.f.file);
      if(out.getPageCount()-antes!==a.pages)throw new Error("O arquivo “"+a.name+"” teve número de páginas diferente do esperado.");
    }
    setProg(90,"Numerando as páginas…");await pausa();
    var pgs=out.getPages(),numerar=$("optNum").checked;
    for(var k=0;k<pgs.length;k++){
      if(k<nReq)rotulaCarimbo(pgs[k],"Requerimento - pág. "+(k+1)+" de "+nReq,fR);
      else if(numerar)rotulaCarimbo(pgs[k],"Anexo - pág. "+(k-nReq+1)+" de "+totA,fR);
    }
    var slug=function(s){return s.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9]+/g,"_").replace(/^_|_$/g,"");};
    out.setTitle("Requerimento de aproveitamento de créditos - "+limpaTexto(d.nome,fR));out.setProducer("Gerador de requerimentos - PPGCIAM/Ufac");out.setCreator("PPGCIAM/Ufac");
    setProg(95,"Finalizando o arquivo…");await pausa();
    var bytes=await out.save();
    var blob=new Blob([bytes],{type:"application/pdf"});st.url=URL.createObjectURL(blob);
    var fn="Aproveitamento_creditos_"+curso+"_"+slug(d.nome).slice(0,40)+".pdf";
    $("btnBaixar").href=st.url;$("btnBaixar").setAttribute("download",fn);$("btnAbrir").href=st.url;
    var b2=$("btnBaixar2");b2.hidden=true;
    if(totA){
      var d2=await PL.PDFDocument.create(),src2=await PL.PDFDocument.load(bytes),idx=[];for(var q=0;q<nReq;q++)idx.push(q);
      (await d2.copyPages(src2,idx)).forEach(function(cp){d2.addPage(cp);});
      var by2=await d2.save();st.url2=URL.createObjectURL(new Blob([by2],{type:"application/pdf"}));
      b2.href=st.url2;b2.setAttribute("download","Requerimento_"+fn);b2.hidden=false;
    }
    $("resTit").textContent="PDF pronto: "+fn;
    $("resDet").textContent=(nReq+totA)+" páginas"+(totA?" ("+nReq+" do requerimento e "+totA+" de anexos)":"")+", "+fmtTam(blob.size)+"."+(totA?" Se preferir assinar só o requerimento, baixe o arquivo com as primeiras "+nReq+" página(s).":"");
    $("resultado").style.display="block";setProg(100,"");$("prog").hidden=true;
    $("resultado").scrollIntoView({behavior:"smooth",block:"center"});
    window.__ultimo={bytes:bytes.length,nReq:nReq,totA:totA};
  }catch(e){
    $("prog").hidden=true;$("statusGer").textContent="";
    r.textContent="Não foi possível gerar o PDF: "+(e&&e.message?e.message:e)+" Se o erro citar um arquivo, remova-o e anexe de novo em outro formato.";r.style.display="block";
  }finally{$("btnGerar").disabled=false;}
}
$("btnGerar").addEventListener("click",gerar);
window.__t={st:st,conferir:conferir};
})();
