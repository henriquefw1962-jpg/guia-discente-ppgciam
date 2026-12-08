// Validações e máscaras de CPF, telefone e e-mail. Funções puras, testadas em tests/validacao.test.js.
// LGPD: nada aqui guarda ou envia dados; só confere o texto digitado.

export function cpfDigits(s){return (s||"").replace(/\D/g,"");}
export function cpfMask(s){var d=cpfDigits(s).slice(0,11),o=d;
  if(d.length>9)o=d.slice(0,3)+"."+d.slice(3,6)+"."+d.slice(6,9)+"-"+d.slice(9);
  else if(d.length>6)o=d.slice(0,3)+"."+d.slice(3,6)+"."+d.slice(6);
  else if(d.length>3)o=d.slice(0,3)+"."+d.slice(3);
  return o;}
export function cpfOk(s){var d=cpfDigits(s);if(d.length!==11||/^(\d)\1{10}$/.test(d))return false;
  for(var t=9;t<11;t++){var sum=0;for(var i=0;i<t;i++)sum+=(+d[i])*(t+1-i);var r=(sum*10)%11%10;if(r!==+d[t])return false;}
  return true;}
export function telFmt(s){var d=(s||"").replace(/\D/g,"");
  if(d.length===11)return "("+d.slice(0,2)+") "+d.slice(2,7)+"-"+d.slice(7);
  if(d.length===10)return "("+d.slice(0,2)+") "+d.slice(2,6)+"-"+d.slice(6);
  return (s||"").trim();}
/* Mensagem de erro de um campo do membro da banca ("" = campo ok). Usada ao gerar e enquanto a pessoa corrige. */
export function msgCampo(k,val,semcpf){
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
export function emailOk(s){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((s||"").trim());}
