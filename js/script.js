// ── FILTER ──────────────────────────────────
function filterCards(btn, category){
  document.querySelectorAll('.filter-btn').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});
  btn.classList.add('active');btn.setAttribute('aria-pressed','true');
  document.querySelectorAll('.manual-card').forEach(card=>{
    card.style.display=(category==='all'||card.dataset.category===category)?'':'none';
  });
}

// ── SINGLE DOWNLOAD ──────────────────────────
async function downloadMockup(id, filename){
  const prog=document.getElementById('dlProgress'),bar=document.getElementById('dlBar'),txt=document.getElementById('dlText');
  prog.classList.add('show');bar.style.width='0%';txt.textContent='Capture en cours…';
  const el=document.getElementById(id);
  if(!el){prog.classList.remove('show');return;}
  let pct=10;bar.style.width=pct+'%';
  const tick=setInterval(()=>{if(pct<80){pct+=8;bar.style.width=pct+'%'}},120);
  try{
    txt.textContent='Rendu HTML → Canvas…';
    const canvas=await html2canvas(el,{backgroundColor:'#0A0A0B',scale:3,useCORS:true,allowTaint:true,logging:false,imageTimeout:0,removeContainer:true});
    clearInterval(tick);bar.style.width='90%';txt.textContent='Conversion WebP…';
    await new Promise(r=>setTimeout(r,80));
    canvas.toBlob(blob=>{
      if(!blob){prog.classList.remove('show');alert('Votre navigateur ne supporte pas WebP. Essayez Chrome ou Edge.');return;}
      bar.style.width='100%';txt.textContent='Téléchargement…';
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a');a.href=url;a.download=`chrono-prestige_mode-emploi_${filename}.webp`;
      a.setAttribute('aria-label',`Fichier téléchargé : mode-emploi ${filename}.webp`);
      document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(url);
      setTimeout(()=>prog.classList.remove('show'),600);
    },'image/webp',0.93);
  }catch(err){clearInterval(tick);console.error(err);prog.classList.remove('show');alert('Erreur capture. Voir console.');}
}

// ── DOWNLOAD ALL ─────────────────────────────
async function downloadAll(){
  const ids=[
    ['mk-c01','01-decouverte'],['mk-c02','02-navigation'],['mk-c03','03-recherche-filtres'],
    ['mk-c04','04-fiche-produit'],['mk-c05','05-panier'],['mk-c06','06-wishlist'],
    ['mk-c07','07-creation-compte'],['mk-c08','08-connexion'],['mk-c09','09-commande'],
    ['mk-c10','10-confirmation'],['mk-c11','11-club-prestige'],['mk-c12','12-devise'],
    ['mk-c13','13-newsletter'],['mk-c14','14-acces-admin'],['mk-c15','15-admin-catalogue'],
    ['mk-c16','16-admin-membres']
  ];
  const prog=document.getElementById('dlProgress'),bar=document.getElementById('dlBar'),txt=document.getElementById('dlText');
  prog.classList.add('show');
  for(let i=0;i<ids.length;i++){
    const [vid,fname]=ids[i];
    txt.textContent=`(${i+1}/${ids.length}) ${fname}…`;
    bar.style.width=((i/ids.length)*100)+'%';
    const el=document.getElementById(vid);if(!el)continue;
    try{
      const canvas=await html2canvas(el,{backgroundColor:'#0A0A0B',scale:3,useCORS:true,allowTaint:true,logging:false,imageTimeout:0,removeContainer:true});
      await new Promise(res=>{
        canvas.toBlob(blob=>{
          if(blob){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`chrono-prestige_mode-emploi_${fname}.webp`;document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(url);}
          res();
        },'image/webp',0.93);
      });
      await new Promise(r=>setTimeout(r,400));
    }catch(e){console.error(vid,e);}
  }
  bar.style.width='100%';txt.textContent='✓ Mode d\'emploi complet téléchargé !';
  setTimeout(()=>prog.classList.remove('show'),1600);
}

document.getElementById('dlProgress').addEventListener('click',function(){this.classList.remove('show')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.getElementById('dlProgress').classList.remove('show')});