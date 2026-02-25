document.addEventListener('DOMContentLoaded',()=>{
  const buttons = document.querySelectorAll('nav button');
  buttons.forEach(btn=>btn.addEventListener('click',()=>{
    const target = btn.dataset.target;
    document.querySelectorAll('.panel').forEach(p=>p.classList.add('hidden'));
    document.getElementById(target).classList.remove('hidden');
  }));

  // Inicializar vistas
  initGallery(document.getElementById('gallery'));
  initWeather(document.getElementById('weather'));
  initPokedex(document.getElementById('pokedex'));
});

// Tema y UI
document.addEventListener('DOMContentLoaded', ()=>{
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  const stored = localStorage.getItem('theme');
  if(stored === 'light') body.classList.remove('dark');
  // Default already dark-styled; allow explicit light mode
  if(stored === 'light') themeToggle.textContent = 'Modo claro';
  else themeToggle.textContent = 'Modo oscuro';

  themeToggle.addEventListener('click', ()=>{
    // toggle between dark (design default) and light
    if(body.classList.contains('light')){
      body.classList.remove('light');
      localStorage.setItem('theme','dark');
      themeToggle.textContent = 'Modo oscuro';
    } else {
      body.classList.add('light');
      localStorage.setItem('theme','light');
      themeToggle.textContent = 'Modo claro';
    }
  });

  // Modal código
  const openCode = document.getElementById('openCode');
  const closeCode = document.getElementById('closeCode');
  const codeModal = document.getElementById('codeModal');
  openCode.addEventListener('click', ()=>{ codeModal.classList.add('show'); codeModal.setAttribute('aria-hidden','false'); });
  closeCode.addEventListener('click', ()=>{ codeModal.classList.remove('show'); codeModal.setAttribute('aria-hidden','true'); });
  codeModal.addEventListener('click',(e)=>{ if(e.target === codeModal){ codeModal.classList.remove('show'); codeModal.setAttribute('aria-hidden','true'); } });

  // Personalización: reemplaza el nombre del desarrollador si está en localStorage
  const devNameEl = document.getElementById('devName');
  const devStored = localStorage.getItem('devName');
  if(devStored) devNameEl.textContent = devStored;
  devNameEl.addEventListener('click', ()=>{
    const v = prompt('Ingresa tu nombre para la firma (se guardará en este navegador):', devNameEl.textContent);
    if(v){ devNameEl.textContent = v; localStorage.setItem('devName', v); }
  });
});
