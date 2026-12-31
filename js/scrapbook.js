import {scratchCard} from './scratch-card.js';
import {pic} from './animations.js';
export function initAlbum(list){
  const album=document.querySelector('#album');
  if(album.children.length)return;
  const words=['I Melted here','Resion of my smile','👀🌷','Ari','🫠😇'];
  const script=t=>{const s=document.createElement('span');s.className='script';s.textContent=t;album.append(s);};
  list.forEach((src,i)=>{
    const f=document.createElement('figure');
    f.innerHTML='<div class="shot"><canvas></canvas></div><figcaption></figcaption>';
    f.querySelector('.shot').prepend(pic(src,`https://picsum.photos/seed/m${i}/400/400`));
    f.querySelector('figcaption').textContent=words[i%5];
    if(i===2){script('Best Friend');f.className='center';}
    album.append(f);scratchCard(f.querySelector('canvas'));
  });
  script('My Star');
}
