// Busca no site inteiro: guias (cartões do índice) e serviços. Os dados vêm do build; nada é enviado ou guardado.
var dados=JSON.parse(document.getElementById('busca-dados').textContent);
var q=document.getElementById('q'),res=document.getElementById('busca-res'),st=document.getElementById('busca-status');
function norm(s){return s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();}
dados.forEach(function(d){d.n=norm([d.guia,d.titulo,d.descricao,d.chaves].join(' '));});
function mostra(){
  var termos=norm(q.value).split(/\s+/).filter(Boolean);res.innerHTML='';
  if(!termos.length){st.textContent='';return;}
  var achou=dados.filter(function(d){return termos.every(function(t){return d.n.indexOf(t)>=0;});});
  st.textContent=achou.length?achou.length+' resultado(s)':'Nada encontrado. Tente outra palavra.';
  achou.slice(0,12).forEach(function(d){
    var li=document.createElement('li'),a=document.createElement('a');a.href=d.href;
    var t=document.createElement('span');t.className='t';t.textContent=d.titulo;
    var g=document.createElement('span');g.className='d';g.textContent=d.guia+' · '+d.descricao;
    a.appendChild(t);a.appendChild(g);li.appendChild(a);res.appendChild(li);
  });
}
q.addEventListener('input',mostra);
