const $=s=>document.querySelector(s), C=CONTEUDO;
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const P=s=>/^\[/.test(s)?"ph":"", BR=s=>E(s).replace(/\n/g,"<br>");

document.querySelectorAll(".sf").forEach(e=>e.innerHTML='<svg viewBox="-50 -50 100 100" aria-hidden="true">'+Array.from({length:16},(_,i)=>`<ellipse cy="-31" rx="6.5" ry="17" fill="#D8AD42" transform="rotate(${i*22.5})"/>`).join("")+'<circle r="15" fill="#493A30"/></svg>');

$("#prom").innerHTML=C.promessas.map(p=>`<article class="ficha rv"><h3 class="${P(p.titulo)}">${E(p.titulo)}</h3>`+[["Contexto",p.contexto],["A lembrança",p.lembranca],["Reflexão",p.reflexao]].map(([k,v])=>`<p><small>${k}</small><span class="${P(v)}">${E(v)}</span></p>`).join("")+`</article>`).join("");

$("#mus").innerHTML=C.musicas.map((m,i)=>`<article class="song rv${i?"":" main"}"><button aria-expanded="false"><b>${E(m.nome)}</b><em>${E(m.artista)}</em><span>${E(m.descricao)}</span></button><div class="story" hidden><p class="${P(m.historia)}">${BR(m.historia)}</p>${m.link?`<a href="${E(m.link)}" target="_blank" rel="noopener">Ouvir</a>`:`<small class="ph">[Espaço para o link do Spotify ou YouTube]</small>`}</div></article>`).join("");

$("#fotos").innerHTML=C.fotos.map((f,i)=>`<figure class="foto rv" style="--r:${[-2,1.5,-1,2.5][i%4]}deg">${f.src?`<img src="${E(f.src)}" alt="${E(f.legenda)}" loading="lazy">`:`<div class="vazio">foto</div>`}<figcaption class="${P(f.legenda)}">${E(f.legenda)}</figcaption></figure>`).join("");

$("#peq").innerHTML=C.pequenas.map(t=>`<li class="rv ${P(t)}">${E(t)}</li>`).join("");

$("#cartas").innerHTML=C.cartas.map((c,i)=>`<button class="env rv" data-i="${i}"><span>${E(c.titulo)}</span><small>${E(c.data)}</small></button>`).join("");

document.addEventListener("click",e=>{
  const s=e.target.closest(".song button");
  if(s){const open=s.getAttribute("aria-expanded")==="true";s.setAttribute("aria-expanded",!open);s.nextElementSibling.hidden=open;return}
  const v=e.target.closest(".env");
  if(v){const c=C.cartas[v.dataset.i];$("#dt").textContent=c.titulo;$("#dd").textContent=c.data;$("#dx").innerHTML=BR(c.texto);$("#dlg").showModal()}
});
$("#dc").onclick=()=>$("#dlg").close();
$("#dlg").addEventListener("click",e=>{if(e.target.id==="dlg")e.target.close()});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));

const A=C.audio||{}, aud=new Audio(), som=$("#som");
function icone(){$("#ic").textContent=aud.paused?"▶":"❚❚";som.classList.toggle("on",!aud.paused);som.setAttribute("aria-label",aud.paused?"Tocar música":"Pausar música")}
if(A.src){aud.src=A.src;aud.loop=true;aud.volume=.6;$("#sn").textContent=A.titulo+" · "+A.artista;aud.onplay=aud.onpause=icone;icone()}
else{som.classList.add("sem");$("#sn").textContent="[Adicione o áudio em content.js]"}
som.onclick=()=>{if(!A.src)return;aud.paused?aud.play().catch(()=>{}):aud.pause()};

function show(){$("#cover").hidden=true;$("#site").hidden=false}
$("#go").onclick=()=>{if(A.src&&A.tocarAoEntrar)aud.play().catch(()=>{});$("#cover").classList.add("out");setTimeout(()=>{show();scrollTo(0,0)},900)};
if(location.hash.length>1)show();
