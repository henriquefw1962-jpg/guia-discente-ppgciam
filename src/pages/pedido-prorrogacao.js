import { carregaPdfLib, carregaLogo } from '../lib/pdflib.js';
let PL = null;
async function usaPdfLib() { if (!PL) PL = await carregaPdfLib(); }
(function(){
"use strict";

var $=function(id){return document.getElementById(id);};
var st={nivel:null,rows:[],files:[],seq:1,url:null,url2:null,dirty:false};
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

/* ================== regras e cálculo ================== */
/* Art. 41/42: 24 (M) e 48 (D) meses da primeira matrícula; qualificação em até 20 (M) e 40 (D) meses.
   Trancamento não suspende o prazo; só a licença-maternidade é descontada. Pedido: até 30 dias antes do prazo máximo da defesa (Res. CONSU 308/2026, Art. 62, § 2º); prorrogação de até 6 meses (§ 1º). */
function lerBase(){
  var ing=parseData($("ingresso").value);if(!ing||!st.nivel)return null;
  var n=st.nivel,MD=n==="M"?24:48,MQ=n==="M"?20:40,lic=0;
  if($("chkLic").checked){var a=parseData($("licIni").value),b=parseData($("licFim").value);if(a&&b&&b.t>=a.t)lic=diffDias(a,b)+1;}
  var qB=addDays(addMonths(ing,MQ),lic),dB=addDays(addMonths(ing,MD),lic),qV=qB,dV=dB,prev=false;
  if($("chkPrev").checked){var pq=parseData($("prevQ").value),pd=parseData($("prevD").value);if(pq){qV=pq;prev=true;}if(pd){dV=pd;prev=true;}}
  return{ing:ing,MD:MD,MQ:MQ,lic:lic,qB:qB,dB:dB,qV:qV,dV:dV,prev:prev};
}
function pedido(){return {Q:$("chkQ").checked,D:$("chkD").checked,nQ:parseData($("novoQ").value),nD:parseData($("novoD").value)};}

function desenhaCalc(){
  var B=lerBase(),P=pedido(),box=$("calcBox");
  if(!B){box.hidden=true;return;}
  box.hidden=false;
  var dp=parseData($("docdata").value),h="<tbody>";
  var base="Primeira matrícula + "+B.MD+" meses"+(B.lic?" + "+B.lic+" dias de licença-maternidade":"");
  h+="<tr><th>Prazo máximo da defesa</th><td><b>"+fmtBRs(B.dB)+"</b><br><small>"+base+"</small></td></tr>";
  if(B.prev&&B.dV.t!==B.dB.t)h+="<tr><th>Prazo vigente da defesa (prorrogação anterior)</th><td><b>"+fmtBRs(B.dV)+"</b></td></tr>";
  h+="<tr><th>Prazo vigente da qualificação</th><td><b>"+fmtBRs(B.qV)+"</b>"+(B.qV.t===B.qB.t?"<br><small>Primeira matrícula + "+B.MQ+" meses"+(B.lic?" + licença":"")+"</small>":"")+"</td></tr>";
  var lim=addDays(B.dV,-60);
  h+="<tr><th>Último dia para este pedido</th><td><b>"+fmtBRs(lim)+"</b><br><small>30 dias antes do prazo máximo da defesa (Resolução CONSU nº 308/2026, art. 62, § 2º)</small></td></tr>";
  if(dp){var d=diffDias(dp,B.dV);
    h+="<tr><th>Antecedência do seu pedido</th><td>"+(d>=0?"<b>"+pl(d,"dia","dias")+"</b> antes do prazo máximo da defesa "+(d>=30?"(dentro do mínimo de 30 dias)":"(<b>menos</b> que os 30 dias exigidos)"):"<b>Prazo já encerrado</b> há "+pl(-d,"dia","dias"))+"</td></tr>";}
  if(P.Q&&P.nQ&&P.nQ.t>B.qV.t)h+="<tr><th>Prorrogação pedida: qualificação</th><td><b>até "+fmtBRs(P.nQ)+"</b><br><small>acréscimo de "+fmtDur(dur(B.qV,P.nQ))+"</small></td></tr>";
  if(P.D&&P.nD&&P.nD.t>B.dV.t)h+="<tr><th>Prorrogação pedida: defesa</th><td><b>até "+fmtBRs(P.nD)+"</b><br><small>acréscimo de "+fmtDur(dur(B.dV,P.nD))+"</small></td></tr>";
  $("calc").innerHTML=h+"</tbody>";
}

/* ================== cronograma ================== */
var SEED={
  q:[["solq","Requerimento da banca de qualificação (mínimo de 15 dias antes do exame)"],["qual","Exame de qualificação"]],
  d:[["x","Conclusão da coleta e da análise dos dados"],["x","Entrega do texto completo ao orientador"],["sol","Requerimento da defesa pelo SEI (mínimo de 30 dias antes da defesa)"],["def","Defesa pública"]]
};
function seedRows(g){SEED[g].forEach(function(s,i){var pos=st.rows.length;if(g==="q"){var firstD=st.rows.findIndex(function(r){return r.g==="d";});if(firstD>-1)pos=firstD;}st.rows.splice(pos+(g==="q"?i:0),0,{id:st.seq++,g:g,k:s[0],etapa:s[1],data:""});});}
function rmRows(g){
  var tem=st.rows.some(function(r){return r.g===g&&r.data;});
  if(tem&&!confirm("Desmarcar apaga as etapas desse grupo que você já preencheu. Continuar?"))return false;
  st.rows=st.rows.filter(function(r){return r.g!==g;});return true;
}
function desenhaCrono(){
  $("crono").innerHTML=st.rows.map(function(r,i){
    return "<li data-i='"+i+"'><div class='e'><label class='sr' for='re"+r.id+"' style='position:absolute;left:-9999px'>Etapa</label><input type='text' id='re"+r.id+"' data-f='etapa' value='"+esc(r.etapa)+"' placeholder='Descreva a etapa'></div><div><label class='sr' for='rd"+r.id+"' style='position:absolute;left:-9999px'>Data</label><input type='date' id='rd"+r.id+"' data-f='data' value='"+esc(r.data)+"'></div><button type='button' class='btn mini perigo' data-f='del' aria-label='Remover etapa'>×</button></li>";
  }).join("");
}
$("crono").addEventListener("input",function(ev){var t=ev.target,li=t.closest("li");if(!li)return;var r=st.rows[+li.getAttribute("data-i")],f=t.getAttribute("data-f");if(f==="etapa"||f==="data"){r[f]=t.value;t.classList.remove("inv");$("erroCrono").style.display="none";st.dirty=true;conferir();}});
$("crono").addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b)return;var i=+b.closest("li").getAttribute("data-i");st.rows.splice(i,1);desenhaCrono();conferir();});
$("btnRow").addEventListener("click",function(){st.rows.push({id:st.seq++,g:"u",k:"x",etapa:"",data:""});desenhaCrono();var l=$("crono").querySelectorAll("li");var e=l[l.length-1].querySelector("input");e&&e.focus();});

/* ================== conferência ================== */
function rowDate(k){var r=st.rows.filter(function(x){return x.k===k&&parseData(x.data);})[0];return r?parseData(r.data):null;}
function conferir(){
  var B=lerBase(),P=pedido(),it=[],err=0;
  var add=function(t,m){it.push({t:t,m:m});if(t==="err")err++;};
  desenhaCalc();
  if(!B){$("avisos").innerHTML="<li class='info'><span class='ic'>i</span><span>Informe a data da primeira matrícula para ver a conferência.</span></li>";return{it:it,err:0};}
  var dp=parseData($("docdata").value);
  if(dp){var d=diffDias(dp,B.dV);
    if(d<0)add("warn","O prazo máximo da defesa terminou há "+pl(-d,"dia","dias")+". Ultrapassar o prazo máximo é motivo de desligamento (Art. 43, VI). Procure a Coordenação ou a Secretaria antes de enviar; este documento não resolve a situação por si só.");
    else if(d<30)add("warn","O pedido está com "+pl(d,"dia","dias")+" de antecedência; a Resolução CONSU nº 308/2026 prevê pedidos com, no mínimo, 30 dias de antecedência do prazo máximo da defesa (art. 62, § 2º). O Colegiado decidirá como tratar o pedido. Converse com a Secretaria antes de enviar.");
    else add("ok","Pedido dentro da antecedência de 30 dias.");}
  if(!P.Q&&!P.D)add("info","Marque o que você pede: qualificação, defesa ou ambas.");
  if(P.Q){if(!P.nQ)add("info","Informe a nova data-limite da qualificação.");
    else if(P.nQ.t<=B.qV.t)add("err","A nova data da qualificação precisa ser posterior ao prazo vigente ("+fmtBR(B.qV)+").");
    else{add("ok","Qualificação: acréscimo de "+fmtDur(dur(B.qV,P.nQ))+".");var lim=P.D&&P.nD?P.nD:B.dV;if(P.nQ.t>lim.t)add("warn","A nova data da qualificação é posterior ao prazo da defesa ("+fmtBR(lim)+"). Verifique se também precisa prorrogar a defesa.");}}
  if(P.D){if(!P.nD)add("info","Informe a nova data-limite da defesa.");
    else if(P.nD.t<=B.dV.t)add("err","A nova data da defesa precisa ser posterior ao prazo vigente ("+fmtBR(B.dV)+").");
    else{var x=dur(B.dV,P.nD);add("ok","Defesa: acréscimo de "+fmtDur(x)+".");if(x.m>6||(x.m===6&&x.d>0))add("warn","A Resolução CONSU nº 308/2026 (art. 62, § 1º) prevê prorrogação de até 6 meses. O acréscimo pedido passa desse limite; converse com a Secretaria antes de enviar.");}}
  var j=$("just").value.trim();
  if(j&&j.length<300)add("warn","A justificativa está curta ("+j.length+" caracteres). O Regimento exige “razões amplamente justificadas”.");
  var comD=st.rows.filter(function(r){return parseData(r.data);});
  if(comD.length<2&&(P.Q||P.D))add("warn","O cronograma tem poucas etapas datadas. Ele precisa mostrar que é viável concluir dentro do prazo pedido.");
  var lQ=P.Q&&P.nQ?P.nQ:B.qV,lD=P.D&&P.nD?P.nD:B.dV;
  var qual=rowDate("qual"),def=rowDate("def"),sol=rowDate("sol"),solq=rowDate("solq");
  if(qual&&qual.t>lQ.t)add("warn","A data do exame de qualificação no cronograma ("+fmtBR(qual)+") ultrapassa o prazo da qualificação ("+fmtBR(lQ)+").");
  if(def&&def.t>lD.t)add("warn","A data da defesa no cronograma ("+fmtBR(def)+") ultrapassa o prazo da defesa ("+fmtBR(lD)+").");
  comD.forEach(function(r){var p=parseData(r.data);if(r.k!=="def"&&r.k!=="qual"&&p.t>lD.t)add("warn","A etapa “"+r.etapa+"” está datada depois do prazo da defesa ("+fmtBR(lD)+").");});
  if(sol&&def&&diffDias(sol,def)<45)add("warn","O requerimento da defesa precisa ser feito com no mínimo 45 dias de antecedência (Resolução CONSU nº 308/2026, art. 93, § 2º); no cronograma há "+pl(diffDias(sol,def),"dia","dias")+".");
  if(solq&&qual&&diffDias(solq,qual)<15)add("warn","O requerimento da banca de qualificação precisa ser feito com no mínimo 15 dias de antecedência ("+(st.nivel==="M"?"Art. 58":"Art. 64")+"); no cronograma há "+pl(diffDias(solq,qual),"dia","dias")+".");
  if(qual&&def&&qual.t>=def.t)add("warn","A qualificação deve ocorrer antes da defesa.");
  if(dp){var pas=comD.filter(function(r){return parseData(r.data).t<dp.t;});if(pas.length)add("warn","Há etapas do cronograma com data anterior à data do pedido ("+pas.length+").");}
  if(!err&&!it.some(function(x){return x.t==="warn";})&&(P.Q||P.D))add("ok","Nenhuma inconsistência encontrada nos dados informados.");
  var ic={ok:"✓",warn:"!",info:"i",err:"×"};
  $("avisos").innerHTML=it.map(function(x){return "<li class='"+(x.t==="err"?"err2 warn":x.t)+"'><span class='ic'>"+ic[x.t]+"</span><span>"+esc(x.m)+"</span></li>";}).join("");
  return{it:it,err:err};
}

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

/* ================== interação ================== */
function mostraTudo(){["s2","s3","s4","s5","s6","s7"].forEach(function(id){$(id).hidden=false;});}
function textoNivel(){$("lblTexto").textContent="Estágio da "+(st.nivel==="M"?"dissertação":"tese");}
document.addEventListener("change",function(ev){
  var t=ev.target;
  if(t.name==="nivel"){st.nivel=t.value;mostraTudo();textoNivel();conferir();return;}
  if(t.id==="chkLic")$("boxLic").hidden=!t.checked;
  if(t.id==="chkPrev")$("boxPrev").hidden=!t.checked;
  if(t.id==="selQual")$("boxQualData").hidden=t.value!=="sim";
  if(t.id==="chkQ"||t.id==="chkD"){
    var g=t.id==="chkQ"?"q":"d",box=g==="q"?"boxQ":"boxD";
    if(t.checked){$(box).hidden=false;if(!st.rows.some(function(r){return r.g===g;}))seedRows(g);}
    else{if(!rmRows(g)){t.checked=true;return;}$(box).hidden=true;}
    $("erroTipo").style.display="none";desenhaCrono();
  }
  st.dirty=true;conferir();
});
["ingresso","docdata","nome","orient","licIni","licFim","prevQ","prevD","novoQ","novoD","qualData","just"].forEach(function(id){$(id).addEventListener("input",function(){this.classList.remove("inv");if(id==="just")$("contJust").textContent=this.value.length+" caracteres";st.dirty=true;if(st.nivel)conferir();});});
$("docdata").value=hojeISO();
window.addEventListener("beforeunload",function(e){if(st.dirty&&!st.url){e.preventDefault();e.returnValue="";}});

/* ================== geração do PDF ================== */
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
  var d=C.d;
  nova();
  titulo("REQUERIMENTO DE PRORROGAÇÃO DE PRAZO - "+d.tipoTit);
  y-=8;
  paragrafo("À Coordenação do Programa de Pós-Graduação em Ciência Animal na Amazônia (PPGCIAM/Ufac)\nAo Colegiado do Programa",10,fB,2);y-=4;
  tbl=null;var lw=130,vw=CW-lw;
  var idr=[["Discente",d.nome]];if(d.matric)idr.push(["Matrícula",d.matric]);
  idr.push(["Curso",d.curso],["Orientador(a)",d.orient]);if(d.coorient)idr.push(["Coorientador(a)",d.coorient]);
  idr.push(["Primeira matrícula",d.ing],["Data do pedido",d.doc]);
  idr.forEach(function(r){linha([{w:lw,t:r[0],bold:true,fill:.94},{w:vw,t:r[1]}]);});
  y-=10;
  paragrafo("O(a) discente acima identificado(a) vem requerer, nos termos do Art. 42 do Regimento Interno do Programa e do Art. 62 da Resolução CONSU nº 308/2026, a prorrogação do prazo "+d.objeto+", conforme o quadro abaixo, apresentando a justificativa, o cronograma de conclusão e a anuência do(a) orientador(a).");
  /* prazos */
  titulo("PRAZOS");
  var w1=150,w2=105,w3=105,w4=CW-w1-w2-w3;
  tbl={head:[{w:w1,t:"Etapa",bold:true,fill:.94},{w:w2,t:"Prazo vigente",bold:true,fill:.94,align:"c"},{w:w3,t:"Novo prazo pedido",bold:true,fill:.94,align:"c"},{w:w4,t:"Acréscimo",bold:true,fill:.94,align:"c"}]};
  linha(tbl.head,true);
  d.prazos.forEach(function(r){linha([{w:w1,t:r[0],bold:true},{w:w2,t:r[1],align:"c"},{w:w3,t:r[2],align:"c",bold:true},{w:w4,t:r[3],align:"c"}]);});
  tbl=null;y-=4;
  paragrafo(d.baseCalculo,8.5,fR,2);
  paragrafo(d.antec,8.5,fR,8);
  /* situação */
  titulo("SITUAÇÃO ATUAL DO(A) DISCENTE");
  d.sit.forEach(function(r){linha([{w:lw+30,t:r[0],bold:true,fill:.94},{w:CW-lw-30,t:r[1]}]);});
  y-=10;
  /* justificativa */
  titulo("JUSTIFICATIVA");y-=8;
  paragrafo(d.just,10);
  y-=4;
  /* cronograma */
  titulo("CRONOGRAMA DE CONCLUSÃO");
  var c1=92,c2=CW-c1;
  tbl={head:[{w:c1,t:"Data prevista",bold:true,fill:.94,align:"c"},{w:c2,t:"Etapa",bold:true,fill:.94}]};
  linha(tbl.head,true);
  d.crono.forEach(function(r){linha([{w:c1,t:r[0],align:"c",bold:true},{w:c2,t:r[1]}]);});
  tbl=null;y-=10;
  /* anexos */
  if(C.anexos.length){
    titulo("RELAÇÃO DOS DOCUMENTOS ANEXOS");
    var a1=38,a3=110,a2=CW-a1-a3;
    tbl={head:[{w:a1,t:"Item",bold:true,fill:.94,align:"c"},{w:a2,t:"Documento (arquivo)",bold:true,fill:.94},{w:a3,t:"Páginas do anexo",bold:true,fill:.94,align:"c"}]};
    linha(tbl.head,true);
    C.anexos.forEach(function(a,i){linha([{w:a1,t:String(i+1),align:"c"},{w:a2,t:a.desc+" ("+a.name+")"},{w:a3,t:a.pag,align:"c"}]);});
    tbl=null;y-=4;
    paragrafo("Total: "+C.totalAnexo+" página(s) de anexos, numeradas de forma própria (Anexo - pág. x de "+C.totalAnexo+").",8.5,fR,8);
  }
  /* fecho */
  garante(150);
  paragrafo("Termos em que pede deferimento.",10,fR,6);
  paragrafo("Rio Branco - AC, "+d.doc+".",10,fR,2);
  assin(ML+60,PW-ML-60,d.nome,"Discente");
  y-=8;
  garante(170);
  titulo("ANUÊNCIA DO(A) ORIENTADOR(A)");y-=8;
  paragrafo("Declaro estar ciente e de acordo com o pedido de prorrogação acima e com o cronograma apresentado, comprometendo-me a acompanhar a sua execução.",10);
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
  var bad=[],msg=[];
  var chk=function(id,ok){var e=$(id);e.classList.toggle("inv",!ok);if(!ok)bad.push(e);return ok;};
  var P=pedido();
  chk("nome",!!$("nome").value.trim());chk("orient",!!$("orient").value.trim());chk("ingresso",!!parseData($("ingresso").value));chk("docdata",!!parseData($("docdata").value));
  if($("chkLic").checked){chk("licIni",!!parseData($("licIni").value));var a=parseData($("licIni").value),b=parseData($("licFim").value);chk("licFim",!!b&&(!a||b.t>=a.t));}
  if($("chkPrev").checked&&!parseData($("prevD").value)&&!parseData($("prevQ").value)){chk("prevD",false);}
  else if($("chkPrev").checked){["prevD","prevQ"].forEach(function(i){if($(i).value)chk(i,!!parseData($(i).value));});}
  $("erroTipo").style.display=(!P.Q&&!P.D)?"block":"none";if(!P.Q&&!P.D)bad.push($("chkQ"));
  if(P.Q)chk("novoQ",!!P.nQ);if(P.D)chk("novoD",!!P.nD);
  if($("selQual").value==="sim")chk("qualData",!!parseData($("qualData").value));
  chk("just",!!$("just").value.trim());
  var okRow=st.rows.some(function(r){return r.etapa.trim()&&parseData(r.data);});
  $("erroCrono").style.display=okRow?"none":"block";if(!okRow)bad.push($("btnRow"));
  st.rows.forEach(function(r){var li=document.getElementById("re"+r.id);if(li){var tem=!!r.data&&!r.etapa.trim();li.classList.toggle("inv",tem);if(tem)bad.push(li);var dd=$("rd"+r.id);var sem=!!r.etapa.trim()&&!parseData(r.data);dd.classList.toggle("inv",sem);if(sem)bad.push(dd);}});
  $("erroOri").style.display=$("chkOri").checked?"none":"block";if(!$("chkOri").checked)bad.push($("chkOri"));
  return bad;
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
    var iP=await out.embedJpg(await carregaLogo('img/logo-ppgciam.jpg')),iU=await out.embedJpg(await carregaLogo('img/logo-ufac.jpg'));
    var n=st.nivel,B=lerBase(),P=pedido(),dp=parseData($("docdata").value);
    var prazos=[];
    if(P.Q)prazos.push(["Qualificação",fmtBR(B.qV),fmtBR(P.nQ),fmtDur(dur(B.qV,P.nQ))]);
    if(P.D)prazos.push(["Defesa (prazo máximo)",fmtBR(B.dV),fmtBR(P.nD),fmtDur(dur(B.dV,P.nD))]);
    var antd=diffDias(dp,B.dV);
    var antec="Antecedência do pedido: "+(antd>=0?pl(antd,"dia","dias")+" antes do prazo máximo da defesa ("+fmtBR(B.dV)+"); a Resolução CONSU nº 308/2026 prevê, no mínimo, 30 dias (Art. 62, § 2º).":"o prazo máximo da defesa ("+fmtBR(B.dV)+") encerrou-se há "+pl(-antd,"dia","dias")+".");
    var baseCalc="Prazo calculado pelo(a) discente: primeira matrícula ("+fmtBR(B.ing)+") + "+B.MD+" meses para a defesa e + "+B.MQ+" meses para a qualificação"+(B.lic?", acrescidos de "+pl(B.lic,"dia","dias")+" de licença-maternidade":"")+(B.prev?"; prazos vigentes conforme prorrogação anterior informada":"")+". A conferência cabe à Secretaria.";
    var qd=$("selQual").value==="sim"?"Realizada (aprovado) em "+fmtBR(parseData($("qualData").value)):"Ainda não realizada";
    var sit=[["Qualificação",qd],["Créditos em disciplinas",{ok:"Concluídos",falta:"Faltam créditos"}[$("selDisc").value]],["Atividades complementares (ACC)",$("selAcc").selectedOptions[0].textContent],[(n==="M"?"Dissertação":"Tese"),$("selTexto").value],["Artigo derivado da pesquisa",$("selArt").value]];
    var mots=Array.prototype.slice.call(document.querySelectorAll("input[name=mot]:checked")).map(function(x){return x.value;});
    if(mots.length)sit.push(["Natureza dos motivos",mots.join("; ")]);
    if($("outras").value.trim())sit.push(["Outras pendências",$("outras").value.trim()]);
    var rows=st.rows.filter(function(r){return r.etapa.trim()&&parseData(r.data);}).map(function(r){return{p:parseData(r.data),e:r.etapa.trim()};});
    rows.sort(function(a,b){return a.p.t-b.p.t;});
    var anx=st.files.map(function(f){return{f:f,desc:f.desc.trim()||"Documento comprobatório",name:f.name,pages:f.pages,pag:""};});
    var p0=1;anx.forEach(function(a){a.pag=a.pages>1?p0+" a "+(p0+a.pages-1):String(p0);p0+=a.pages;});
    var totA=p0-1;
    var tipoTit=P.Q&&P.D?"QUALIFICAÇÃO E DEFESA":P.Q?"QUALIFICAÇÃO":"DEFESA";
    var obj=P.Q&&P.D?"da qualificação e da defesa":P.Q?"da qualificação":"da defesa";
    var d={nome:$("nome").value.trim(),matric:$("matric").value.trim(),orient:$("orient").value.trim(),coorient:$("coorient").value.trim(),curso:n==="M"?"Mestrado":"Doutorado",ing:fmtBR(B.ing),doc:fmtExt(dp),tipoTit:tipoTit,objeto:obj,prazos:prazos,baseCalculo:baseCalc,antec:antec,sit:sit,just:$("just").value.trim(),crono:rows.map(function(r){return[fmtBR(r.p),r.e];})};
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
    out.setTitle("Requerimento de prorrogação - "+limpaTexto(d.nome,fR));out.setProducer("Gerador de requerimento de prorrogação - PPGCIAM/Ufac");out.setCreator("PPGCIAM/Ufac");
    setProg(95,"Finalizando o arquivo…");await pausa();
    var bytes=await out.save();
    var blob=new Blob([bytes],{type:"application/pdf"});st.url=URL.createObjectURL(blob);
    var fn="Prorrogacao_"+(P.Q&&P.D?"Qualif_Defesa":P.Q?"Qualificacao":"Defesa")+"_"+(n==="M"?"Mestrado":"Doutorado")+"_"+slug(d.nome).slice(0,40)+".pdf";
    $("btnBaixar").href=st.url;$("btnBaixar").setAttribute("download",fn);$("btnAbrir").href=st.url;
    var b2=$("btnBaixar2");b2.hidden=true;
    if(totA){
      var d2=await PL.PDFDocument.create(),src2=await PL.PDFDocument.load(bytes),idx=[];for(var q=0;q<nReq;q++)idx.push(q);
      (await d2.copyPages(src2,idx)).forEach(function(cp){d2.addPage(cp);});
      d2.setTitle("Requerimento de prorrogação - "+limpaTexto(d.nome,fR));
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
window.__t={st:st,lerBase:lerBase,conferir:conferir,addMonths:addMonths,dur:dur,fromT:fromT,parseData:parseData};
})();
