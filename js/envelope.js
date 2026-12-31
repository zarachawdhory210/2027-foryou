import C from '../config.js';
import {pic,stickers} from './animations.js';
export function initEnvelope(text){
  const env=document.querySelector('#envelope'),letter=document.querySelector('#letter');
  env.onclick=()=>{
    env.disabled=true;
    const show=async()=>{
      env.style.display='none';env.nextElementSibling.hidden=true;
      letter.innerHTML='<div><h3>Ari…</h3><p class="typing"></p></div><aside></aside><b>Just Friend</b>';
      C.memories.slice(0,4).forEach((s,i)=>letter.querySelector('aside').append(pic(s,`https://picsum.photos/seed/m${i}/400/400`)));
      const sec=letter.closest('section');
      sec.querySelectorAll('.stk').forEach(e=>e.remove());
      letter.style.display='grid';
      window.gsap?.from(letter,{y:120,opacity:0,duration:1});
      const p=letter.querySelector('p');
      for(const ch of text){p.textContent+=ch;await new Promise(r=>setTimeout(r,65));}
      p.classList.remove('typing');
      stickers(sec);
    };
    if(!window.gsap)return show();
    gsap.timeline({onComplete:show}).to('.seal',{scale:0,duration:.3}).to('.flap',{rotateX:180,duration:.8}).to(env,{y:60,opacity:0,duration:.5},'+=.2');
  };
}
