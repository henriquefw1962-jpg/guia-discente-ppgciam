import { carregaPdfLib } from '../lib/pdflib.js';
let PL = null;
async function usaPdfLib() { if (!PL) PL = await carregaPdfLib(); }
import { LOGO_P_B64, LOGO_U_B64 } from '../generators/logos.js';
(function(){
"use strict";
var LOGO_P=LOGO_P_B64, LOGO_U=LOGO_U_B64;

var $=function(id){return document.getElementById(id);};
var st={tipo:null,files:[],seq:1,url:null,url2:null,dirty:false};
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


/* ================== anexos ================== */
function ehPdf(f){return /\.pdf$/i.test(f.name)||f.type==="application/pdf";}
function ehImg(f){return /^image\//.test(f.type)||/\.(jpe?g|png|gif|bmp|webp)$/i.test(f.name);}
async function lerPdf(file){await usaPdfLib();var doc=await PL.PDFDocument.load(await file.arrayBuffer(),{updateMetadata:false});return doc.getPageCount();}
async function anexar(files){
  var msg=[];$("aMsg").textContent="Lendo os arquivos…";
  for(var i=0;i<files.length;i++){
    var f=files[i];
    try{
      var rec={id:st.seq++,file:f,name:f.name,size:f.size,desc:"Documento comprobatório"};
      if(ehPdf(f)){rec.kind="pdf";rec.pages=await lerPdf(f);}
      else if(ehImg(f)){rec.kind="img";rec.pages=1;var bm=await createImageBitmap(f);bm.close&&bm.close();}
      else throw new Error("formato não aceito (envie PDF, JPG ou PNG)");
      st.files.push(rec);st.dirty=true;
    }catch(e){
      var m=String(e&&e.message||e);
      if(/encrypt/i.test(m))m="PDF protegido por senha. Abra-o e salve uma cópia sem proteção (Imprimir > Salvar como PDF)";
      else if(/Failed to parse|Invalid|No PDF header|trailer|Expected/i.test(m)&&ehPdf(f))m="o PDF parece estar danificado ou em formato não suportado. Tente abri-lo e salvá-lo de novo como PDF";
      else if(ehImg(f)&&!/formato/.test(m))m="não foi possível ler a imagem (HEIC não é aceito; converta para JPG ou PNG)";
      msg.push("“"+f.name+"”: "+m+".");
    }
  }
  $("aMsg").innerHTML=msg.map(esc).join("<br>");desenhaAnexos();
}
function desenhaAnexos(){
  $("aLista").innerHTML=st.files.map(function(f,i){
    return "<li data-j='"+i+"'><div class='l1'><span class='nm'>"+esc(f.name)+"</span><span class='bt'><button type='button' class='btn mini' data-f='up' "+(i===0?"disabled":"")+" aria-label='Mover para cima'>↑</button><button type='button' class='btn mini' data-f='down' "+(i===st.files.length-1?"disabled":"")+" aria-label='Mover para baixo'>↓</button><button type='button' class='btn mini perigo' data-f='del'>Remover</button></span></div>"+
    "<small>"+(f.kind==="pdf"?f.pages+" página(s)":"imagem (1 página)")+" · "+fmtTam(f.size)+"</small><br><label for='ad"+f.id+"' style='font-size:.85rem;margin-top:4px'>Que documento é este?</label><input type='text' id='ad"+f.id+"' data-f='desc' value='"+esc(f.desc)+"' maxlength='120'></li>";
  }).join("");
}
$("aAdd").addEventListener("click",function(){$("aFile").value="";$("aFile").click();});
$("aFile").addEventListener("change",function(){if(this.files&&this.files.length)anexar(Array.prototype.slice.call(this.files));});
$("aLista").addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b||b.disabled)return;var j=+b.closest("li").getAttribute("data-j"),A=st.files,k=b.getAttribute("data-f");
  if(k==="del")A.splice(j,1);else if(k==="up"&&j>0){var t=A[j];A[j]=A[j-1];A[j-1]=t;}else if(k==="down"&&j<A.length-1){var t2=A[j];A[j]=A[j+1];A[j+1]=t2;}desenhaAnexos();});
$("aLista").addEventListener("input",function(ev){var t=ev.target;if(t.getAttribute("data-f")==="desc")st.files[+t.closest("li").getAttribute("data-j")].desc=t.value;});



/* ================== tipos ================== */
var TIPOS={
  geral:{tit:"REQUERIMENTO",h3:"O que você pede",h4:"Justificativa",dica:"Explique o motivo do pedido de forma clara e objetiva. Se houver fundamento em norma ou documento, cite.",oriObr:false},
  tranc:{tit:"REQUERIMENTO DE TRANCAMENTO DE CURSO",h3:"Dados do trancamento",h4:"Justificativa",dica:"Explique o motivo do trancamento (o Regimento exige “devidas justificativas”). Se puder, anexe comprovantes.",oriObr:true},
  disc:{tit:"REQUERIMENTO DE TRANCAMENTO DE MATRÍCULA EM DISCIPLINA",h3:"Dados da disciplina",h4:"Justificativa",dica:"Explique o motivo do trancamento da disciplina.",oriObr:true},
  desist:{tit:"REQUERIMENTO DE DESISTÊNCIA DO CURSO",h3:"Dados da desistência",h4:"Motivo",dica:"Informe o motivo da desistência. O pedido é de vontade expressa do discente.",oriObr:false}
};
var TXTORI={geral:"Já conversei com o(a) meu(minha) orientador(a) e o espaço de ciência dele(a) será assinado.",tranc:"Já conversei com o(a) meu(minha) orientador(a), que está de acordo com o trancamento (anuência exigida pelo Art. 36).",disc:"Já conversei com o(a) meu(minha) orientador(a), que está de acordo com o trancamento da disciplina (anuência exigida pelo Art. 35).",desist:"Informei o(a) meu(minha) orientador(a) sobre a desistência."};

function pct(){
  var ini=parseData($("dIni").value),fim=parseData($("dFim").value),ped=parseData($("docdata").value);
  if(!ini||!fim||!ped||fim.t<=ini.t)return null;
  var p=(ped.t-ini.t)/(fim.t-ini.t)*100;return Math.max(0,Math.min(100,p));
}
function fimTranc(){var i=parseData($("tIni").value);return i?addDays(addMonths(i,6),-1):null;}
function precisaOri(){var t=st.tipo;if(t==="tranc")return true;if(t==="disc")return $("dCond").value==="R";if(t==="desist")return true;if(t==="geral")return $("oriGeral").checked;return false;}

function conferir(){
  var it=[],err=0,add=function(t,m){it.push({t:t,m:m});if(t==="err")err++;};
  var t=st.tipo;if(!t){return{it:it,err:0};}
  var n=$("nivel").value,dp=parseData($("docdata").value);
  if(t==="tranc"){
    var ing=parseData($("tIng").value),ini=parseData($("tIni").value),fim=fimTranc();
    $("tCalc").innerHTML=fim?"Período pedido: <b>"+fmtBR(ini)+" a "+fmtBR(fim)+"</b> (6 meses).":"";
    if(n==="M"&&$("tRen").checked)add("err","No Mestrado não há renovação do trancamento (Art. 36).");
    if(ing&&ini){
      if(ini.t<addMonths(ing,6).t)add("warn","O Regimento só admite o trancamento a partir do segundo semestre letivo do curso (Art. 36). O início informado é menos de 6 meses depois da primeira matrícula; a Secretaria vai conferir.");
      else add("ok","Início do trancamento compatível com a regra do segundo semestre (confirmação final pela Secretaria).");
    }
    if(ini&&dp&&ini.t<dp.t)add("warn","O início do trancamento é anterior à data do pedido. O Colegiado decidirá se o pedido retroativo pode ser aceito.");
    if(n==="D"&&$("tRen").checked)add("info","Doutorado: uma única renovação, por igual período (até 12 meses no total).");
    add("info","O período de trancamento conta no prazo máximo do curso, salvo licença-maternidade (Art. 36, § 2º).");
  }
  if(t==="disc"){
    var p=pct(),ini2=parseData($("dIni").value),fim2=parseData($("dFim").value);
    if(p==null)$("dCalc").textContent="";
    else $("dCalc").innerHTML="Na data do pedido, decorreu aproximadamente <b>"+Math.round(p)+"%</b> do período da disciplina (cálculo por datas).";
    if(ini2&&fim2&&fim2.t<=ini2.t)add("err","O término da disciplina precisa ser posterior ao início.");
    if(p!=null){if(p>25)add("warn","Passou de 25% do desenvolvimento da disciplina (Art. 35). Pelo Regimento, o trancamento só é possível antes disso; o Colegiado decidirá. Converse com a Secretaria.");else add("ok","Dentro do limite de 25% do desenvolvimento da disciplina (confirmação final pela Secretaria).");}
    if($("dPrim").value==="S")add("warn","O trancamento de disciplina só é permitido uma vez durante o curso (Res. CONSU nº 50, Art. 28, § 2º).");
    if($("dCond").value==="E")add("info","O Regimento do Programa não trata expressamente do trancamento por aluno especial; o Colegiado decide o pedido.");
  }
  if(t==="desist")add("info","Depois de aceita, a desistência não permite retorno automático (Art. 43, IX).");
  var j=$("just").value.trim();
  if(!j)add("info","Preencha a justificativa.");
  var ic={ok:"✓",warn:"!",info:"i",err:"×"};
  if(!it.length)add("ok","Nenhuma inconsistência encontrada nos dados informados.");
  $("avisos").innerHTML=it.map(function(x){return "<li class='"+(x.t==="err"?"err2 warn":x.t)+"'><span class='ic'>"+ic[x.t]+"</span><span>"+esc(x.m)+"</span></li>";}).join("");
  return{it:it,err:err};
}

/* ================== interação ================== */
function mostra(){
  var t=st.tipo,T=TIPOS[t];
  ["s2","s3","s4","s5","s6"].forEach(function(id){$(id).hidden=false;});
  ["geral","tranc","disc","desist"].forEach(function(k){$("b_"+k).hidden=(k!==t);});
  $("b_ciT").hidden=(t!=="tranc");
  $("h3t").textContent=T.h3;$("h4t").textContent=T.h4;$("lblJust").textContent=T.h4;$("dicaJust").textContent=T.dica;
  $("txtOri").textContent=TXTORI[t];
  $("cOri").hidden=(t==="disc"&&$("dCond").value==="E");
  $("lOri").hidden=!precisaOri();
  conferir();
}
document.addEventListener("change",function(ev){
  var x=ev.target;
  if(x.name==="tipo"){st.tipo=x.value;mostra();return;}
  if(x.id==="dCond"||x.id==="oriGeral")mostra();
  st.dirty=true;conferir();
});
["nome","orient","nivel","docdata","objeto","tIng","tIni","dNome","dSem","dIni","dFim","just"].forEach(function(id){$(id).addEventListener("input",function(){this.classList.remove("inv");st.dirty=true;if(st.tipo)conferir();});});
$("docdata").value=hojeISO();
(function(){
  var MAPA={"geral":"geral","trancamento-curso":"tranc","trancamento-disciplina":"disc","desistencia":"desist"},q="";
  try{q=new URLSearchParams(location.search).get("tipo")||"";}catch(e){}
  var t=MAPA[q];if(!t)return;
  var r=document.querySelector("input[name=tipo][value="+t+"]");if(!r)return;
  r.checked=true;st.tipo=t;$("s1").hidden=true;$("voltaTipo").hidden=false;
  var T=TIPOS[t].tit.toLowerCase().replace(/(^|\s)(\S)/g,function(m,a,b){return a+b.toUpperCase();}).replace(/ De /g," de ").replace(/ Do /g," do ").replace(/ Em /g," em ");
  document.querySelector("header.top h1").textContent=T;document.title=T+" | PPGCIAM";
  mostra();
})();
window.addEventListener("beforeunload",function(e){if(st.dirty&&!st.url){e.preventDefault();e.returnValue="";}});

/* ================== geração do PDF ================== */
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
    var pad=3.5,lhh=11,sz=8.8,maxL=1,L=cells.map(function(c){var f=c.bold?fB:fR,ls=quebra(S(c.t),f,sz,c.w-2*pad);maxL=Math.max(maxL,ls.length);return ls;});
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
  titulo(d.titulo);y-=8;
  paragrafo("À Coordenação do Programa de Pós-Graduação em Ciência Animal na Amazônia (PPGCIAM/Ufac)"+(d.colegiado?"\nAo Colegiado do Programa":""),10,fB,2);y-=4;
  d.id.forEach(function(r){linha([{w:lw,t:r[0],bold:true,fill:.94},{w:vw,t:r[1]}]);});
  y-=10;
  d.blocos.forEach(function(b){
    if(b.k==="par")paragrafo(b.t,b.sz||10,b.bold?fB:fR,b.gap);
    else if(b.k==="tit"){titulo(b.t);y-=(b.pad||0);}
    else if(b.k==="tab"){b.rows.forEach(function(r){linha([{w:lw,t:r[0],bold:true,fill:.94},{w:vw,t:r[1]}]);});y-=10;}
  });
  if(C.anexos.length){
    titulo("RELAÇÃO DOS DOCUMENTOS ANEXOS");
    var a1=38,a3=110,a2=CW-a1-a3;
    tbl={head:[{w:a1,t:"Item",bold:true,fill:.94,align:"c"},{w:a2,t:"Documento (arquivo)",bold:true,fill:.94},{w:a3,t:"Páginas do anexo",bold:true,fill:.94,align:"c"}]};
    linha(tbl.head,true);
    C.anexos.forEach(function(a,i){linha([{w:a1,t:String(i+1),align:"c"},{w:a2,t:a.desc+" ("+a.name+")"},{w:a3,t:a.pag,align:"c"}]);});
    tbl=null;y-=4;
    paragrafo("Total: "+C.totalAnexo+" página(s) de anexos, numeradas de forma própria (Anexo - pág. x de "+C.totalAnexo+").",8.5,fR,8);
  }
  garante(150);
  paragrafo("Termos em que pede deferimento.",10,fR,6);
  paragrafo("Rio Branco - AC, "+d.doc+".",10,fR,2);
  assin(ML+60,PW-ML-60,d.nome,"Discente");
  if(d.ori){y-=8;garante(170);titulo(d.ori.tit);y-=8;paragrafo(d.ori.txt,10);assin(ML+60,PW-ML-60,d.orient,"Orientador(a)");}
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
  var bad=[],t=st.tipo;
  var chk=function(id,ok){var e=$(id);e.classList.toggle("inv",!ok);if(!ok)bad.push(e);return ok;};
  chk("nome",!!$("nome").value.trim());chk("nivel",!!$("nivel").value);chk("docdata",!!parseData($("docdata").value));
  var cond=(t==="disc"&&$("dCond").value==="E");
  if(!cond)chk("orient",!!$("orient").value.trim());else $("orient").classList.remove("inv");
  if(t==="geral")chk("objeto",!!$("objeto").value.trim());
  if(t==="tranc"){chk("tIng",!!parseData($("tIng").value));chk("tIni",!!parseData($("tIni").value));var okc=$("ciT").checked;$("erroCiT").style.display=okc?"none":"block";if(!okc)bad.push($("ciT"));}
  if(t==="disc"){chk("dNome",!!$("dNome").value.trim());chk("dSem",!!$("dSem").value.trim());chk("dIni",!!parseData($("dIni").value));var a=parseData($("dIni").value),b=parseData($("dFim").value);chk("dFim",!!b&&(!a||b.t>a.t));}
  if(t==="desist"){var okd=$("ciD").checked;$("erroCiD").style.display=okd?"none":"block";if(!okd)bad.push($("ciD"));}
  chk("just",!!$("just").value.trim());
  if(precisaOri()){var ok=$("chkOri").checked;$("erroOri").style.display=ok?"none":"block";if(!ok)bad.push($("chkOri"));}else $("erroOri").style.display="none";
  return bad;
}

function montaConteudo(){
  var t=st.tipo,n=$("nivel").value,curso=n==="M"?"Mestrado":"Doutorado",dp=parseData($("docdata").value),j=$("just").value.trim();
  var d={titulo:TIPOS[t].tit,colegiado:t!=="geral",nome:$("nome").value.trim(),orient:$("orient").value.trim(),doc:fmtExt(dp),id:[],blocos:[],ori:null};
  d.id.push(["Discente",d.nome]);
  if($("matric").value.trim())d.id.push(["Matrícula",$("matric").value.trim()]);
  d.id.push(["Curso",t==="disc"&&$("dCond").value==="E"?"Aluno especial":curso]);
  if(t==="geral"&&$("periodo").value.trim())d.id.push(["Período letivo",$("periodo").value.trim()]);
  if(!(t==="disc"&&$("dCond").value==="E"))d.id.push(["Orientador(a)",d.orient]);
  if($("email").value.trim())d.id.push(["E-mail",$("email").value.trim()]);
  if($("fone").value.trim())d.id.push(["Telefone",$("fone").value.trim()]);
  if(t==="desist"&&$("cpf").value.trim())d.id.push(["CPF",$("cpf").value.trim()]);
  if(t==="geral"){
    d.blocos.push({k:"par",t:"O(a) discente acima identificado(a) vem, respeitosamente, requerer à Coordenação do Programa: "+$("objeto").value.trim()+(/[.;:]$/.test($("objeto").value.trim())?"":".")});
    d.blocos.push({k:"tit",t:"JUSTIFICATIVA",pad:8});
    d.blocos.push({k:"par",t:j||"(sem justificativa adicional)"});
    if($("oriGeral").checked)d.ori={tit:"CIÊNCIA DO(A) ORIENTADOR(A)",txt:"Declaro estar ciente do requerimento acima."};
  }
  if(t==="tranc"){
    var ini=parseData($("tIni").value),fim=fimTranc(),ren=$("tRen").checked;
    d.blocos.push({k:"par",t:"O(a) discente acima identificado(a) vem requerer, nos termos do Art. 36 do Regimento Interno do Programa, o trancamento integral do curso de "+curso+", pelo período de 6 (seis) meses, de "+fmtBR(ini)+" a "+fmtBR(fim)+(ren?", em caráter de renovação de trancamento anteriormente concedido":"")+"."});
    d.blocos.push({k:"tab",rows:[["Primeira matrícula",fmtBR(parseData($("tIng").value))],["Período de trancamento",fmtBR(ini)+" a "+fmtBR(fim)+(ren?" (renovação)":"")]]});
    d.blocos.push({k:"tit",t:"JUSTIFICATIVA",pad:8});
    d.blocos.push({k:"par",t:j});
    d.blocos.push({k:"par",t:"O(a) discente declara estar ciente de que o período de trancamento é contabilizado no prazo máximo para a conclusão do curso, exceto em caso de licença-maternidade, e de que, concluído o período sem requerimento formal de reingresso ou de continuidade, entrará em processo de jubilamento (Art. 36, §§ 1º e 2º).",sz:9,gap:6});
    d.ori={tit:"ANUÊNCIA DO(A) ORIENTADOR(A)",txt:"Declaro estar ciente e de acordo com o pedido de trancamento do curso."};
  }
  if(t==="disc"){
    var esp=$("dCond").value==="E",p=pct(),ini2=parseData($("dIni").value),fim2=parseData($("dFim").value);
    var rows=[["Disciplina",$("dNome").value.trim()+($("dCod").value.trim()?" ("+$("dCod").value.trim()+")":"")]];
    if($("dDoc").value.trim())rows.push(["Docente",$("dDoc").value.trim()]);
    rows.push(["Período letivo",$("dSem").value.trim()],["Início e término",fmtBR(ini2)+" a "+(fim2?fmtBR(fim2):"")]);
    if(p!=null)rows.push(["Desenvolvimento decorrido","aproximadamente "+Math.round(p)+"% na data do pedido (cálculo do discente, por datas)"]);
    rows.push(["Trancamento anterior",$("dPrim").value==="S"?"Já trancou outra disciplina neste curso":"Primeiro trancamento de disciplina"]);
    d.blocos.push({k:"par",t:"O(a) discente acima identificado(a) vem requerer, nos termos do Art. 35 do Regimento Interno do Programa, o trancamento da sua matrícula na disciplina abaixo indicada."});
    d.blocos.push({k:"tab",rows:rows});
    d.blocos.push({k:"tit",t:"JUSTIFICATIVA",pad:8});
    d.blocos.push({k:"par",t:j});
    if(!esp)d.ori={tit:"ANUÊNCIA DO(A) ORIENTADOR(A)",txt:"Declaro estar ciente e de acordo com o pedido de trancamento da disciplina."};
  }
  if(t==="desist"){
    d.blocos.push({k:"par",t:"O(a) discente acima identificado(a) vem, por vontade expressa, requerer a sua desistência do curso de "+curso+" do Programa, com o cancelamento da matrícula e o consequente desligamento."});
    d.blocos.push({k:"tit",t:"MOTIVO",pad:8});
    d.blocos.push({k:"par",t:j});
    d.blocos.push({k:"par",t:"O(a) discente declara estar ciente de que a desistência por vontade expressa não confere direito de retorno, ainda que não esgotado o prazo máximo de integralização, e de que só poderá retornar ao Programa mediante classificação em novo processo seletivo, após dois anos (Art. 43, IX do Regimento Interno).",sz:9,gap:6});
    d.ori={tit:"CIÊNCIA DO(A) ORIENTADOR(A)",txt:"Declaro estar ciente da desistência do(a) discente acima identificado(a)."};
  }
  return d;
}

async function gerar(){
  var c=conferir(),bad=validaTudo(),r=$("resumoErro");r.style.display="none";
  var msgs=[];if(bad.length)msgs.push("preencha os campos destacados em vermelho");if(c.err)msgs.push("corrija os erros da conferência");
  if(msgs.length){r.textContent="Para gerar: "+msgs.join("; ")+".";r.style.display="block";(bad[0]||$("avisos")).scrollIntoView({behavior:"smooth",block:"center"});return;}
  $("btnGerar").disabled=true;$("resultado").style.display="none";
  if(st.url){URL.revokeObjectURL(st.url);st.url=null;}if(st.url2){URL.revokeObjectURL(st.url2);st.url2=null;}
  try{
    setProg(4,"Preparando…");await pausa();
    await usaPdfLib();
    var out=await PL.PDFDocument.create();
    var fR=await out.embedFont(PL.StandardFonts.Helvetica),fB=await out.embedFont(PL.StandardFonts.HelveticaBold);
    var iP=await out.embedJpg(b64(LOGO_P)),iU=await out.embedJpg(b64(LOGO_U));
    var d=montaConteudo();
    var anx=st.files.map(function(f){return{f:f,desc:f.desc.trim()||"Documento comprobatório",name:f.name,pages:f.pages,pag:""};});
    var p0=1;anx.forEach(function(a){a.pag=a.pages>1?p0+" a "+(p0+a.pages-1):String(p0);p0+=a.pages;});
    var totA=p0-1;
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
    var pre={geral:"Requerimento",tranc:"Trancamento_curso",disc:"Trancamento_disciplina",desist:"Desistencia"}[st.tipo];
    out.setTitle(limpaTexto(d.titulo,fR)+" - "+limpaTexto(d.nome,fR));out.setProducer("Gerador de requerimentos - PPGCIAM/Ufac");out.setCreator("PPGCIAM/Ufac");
    setProg(95,"Finalizando o arquivo…");await pausa();
    var bytes=await out.save();
    var blob=new Blob([bytes],{type:"application/pdf"});st.url=URL.createObjectURL(blob);
    var fn=pre+"_"+slug(d.nome).slice(0,40)+".pdf";
    $("btnBaixar").href=st.url;$("btnBaixar").setAttribute("download",fn);$("btnAbrir").href=st.url;
    var b2=$("btnBaixar2");b2.hidden=true;
    if(totA){
      var d2=await PL.PDFDocument.create(),src2=await PL.PDFDocument.load(bytes),idx=[];for(var q=0;q<nReq;q++)idx.push(q);
      (await d2.copyPages(src2,idx)).forEach(function(cp){d2.addPage(cp);});
      var by2=await d2.save();st.url2=URL.createObjectURL(new Blob([by2],{type:"application/pdf"}));
      b2.href=st.url2;b2.setAttribute("download","Requerimento_"+fn);b2.hidden=false;
    }
    $("resTit").textContent="PDF pronto: "+fn;
    $("resDet").textContent=(nReq+totA)+" páginas"+(totA?" ("+nReq+" do requerimento e "+totA+" de anexos)":"")+", "+fmtTam(blob.size)+"."+(totA?" Se preferir assinar só o requerimento, baixe o arquivo com as primeiras "+nReq+" páginas.":"");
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
