function initPokedex(container){
  container.innerHTML = `
    <h2>Pokédex - PokeAPI</h2>
    <div class="search-row"><input id="pokeName" placeholder="Nombre o id, p.ej. pikachu o 25"><button id="btnPoke" class="btn btn-primary">Buscar</button></div>
    <div id="pokeResult"></div>
  `;

  const performSearch = async ()=>{
    const q = container.querySelector('#pokeName').value.trim().toLowerCase();
    const out = container.querySelector('#pokeResult');
    out.innerHTML = '';
    if(!q){ out.innerHTML = '<p>Ingresa un nombre o id.</p>'; return; }
    try{
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(q)}`);
      if(!res.ok) throw new Error('Pokémon no encontrado');
      const p = await res.json();
      out.innerHTML = renderPokemon(p);
    }catch(err){ out.innerHTML = `<p>Error: ${err.message}</p>`; }
  };

  container.querySelector('#btnPoke').addEventListener('click', performSearch);
  container.querySelector('#pokeName').addEventListener('keypress', (e)=>{ if(e.key === 'Enter') performSearch(); });
}

function renderPokemon(p){
  const abilities = p.abilities.map(a=>`<li>${escapeHtml(a.ability.name)}</li>`).join('');
  const types = p.types.map(t=>`<span class="badge">${escapeHtml(t.type.name)}</span>`).join(' ');
  const stats = p.stats.map(s=>`<div>${escapeHtml(s.stat.name)}: ${s.base_stat}</div>`).join('');
  const img = p.sprites.other['official-artwork'].front_default || p.sprites.front_default;
  return `
    <div class="poke-card">
      <img src="${img}" alt="${escapeHtml(p.name)}">
      <div>
        <h3>${escapeHtml(p.name)} <small>#${p.id}</small></h3>
        <div>${types}</div>
        <h4>Habilidades</h4><ul>${abilities}</ul>
        <h4>Stats</h4>${stats}
      </div>
    </div>`;
}

function escapeHtml(s){return String(s).replace(/[&<>"']/g, c=>({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
