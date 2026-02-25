async function initGallery(container){
  container.innerHTML = '<h2>Galería - JSONPlaceholder</h2><div class="gallery-grid" id="photos"></div><div id="imageModal" class="image-modal" role="dialog" aria-hidden="true"><div class="modal-img-content"><button class="btn-close" id="closeImageModal" aria-label="Cerrar">✕</button><img id="modalImage" src="" alt="Imagen ampliada"><div class="image-caption" id="imageCaption"></div></div></div>';
  const grid = container.querySelector('#photos');
  const modal = container.querySelector('#imageModal');
  const modalImg = container.querySelector('#modalImage');
  const caption = container.querySelector('#imageCaption');
  const closeBtn = container.querySelector('#closeImageModal');
  
  try{
    const res = await fetch('https://jsonplaceholder.typicode.com/photos?_limit=12');
    if(!res.ok) throw new Error('Error al obtener fotos');
    const photos = await res.json();
    
    photos.forEach(p=>{
      const card = document.createElement('article');
      card.className = 'photo-card';
      const imgUrl = p.url || p.thumbnailUrl;
      card.innerHTML = `<img src="${p.thumbnailUrl}" alt="${escapeHtml(p.title)}" loading="lazy"><div class="photo-info"><strong>#${p.id}</strong><p>${escapeHtml(p.title)}</p></div>`;
      card.style.cursor = 'pointer';
      card.addEventListener('click', ()=>{
        modalImg.src = imgUrl;
        caption.textContent = p.title;
        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
      grid.appendChild(card);
    });
    
    closeBtn.addEventListener('click', ()=>{
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = 'auto';
    });
    
    modal.addEventListener('click', (e)=>{
      if(e.target === modal){
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
      }
    });
  }catch(err){
    grid.innerHTML = `<div class="error-message">❌ Error: ${err.message}</div>`;
  }
}

function escapeHtml(s){return String(s).replace(/[&<>"']/g, c=>({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
