function initWeather(container){
  container.innerHTML = `
    <h2>Clima - Open-Meteo (sin key)</h2>
    <div class="search-row">
      <input id="city" placeholder="Escribe el nombre de la ciudad, p.ej. Lima" />
      <button id="btnSearch" class="btn btn-primary">Buscar</button>
    </div>
    <div id="weatherResult"></div>
  `;

  const performSearch = async ()=>{
    const city = container.querySelector('#city').value.trim();
    const out = container.querySelector('#weatherResult');
    out.innerHTML = '';
    if(!city){ out.innerHTML = '<p>Ingresa una ciudad.</p>'; return; }
    try{
      // Geocoding con Nominatim (OpenStreetMap) - no requiere key
      const geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}`;
      const geoRes = await fetch(geoUrl, {headers:{'Accept':'application/json'}});
      if(!geoRes.ok) throw new Error('Error en geocoding');
      const places = await geoRes.json();
      if(!places || places.length === 0) throw new Error('Ciudad no encontrada');
      const place = places[0];
      const lat = place.lat;
      const lon = place.lon;

      // Petición a Open-Meteo para obtener clima actual (sin key)
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&temperature_unit=celsius&timezone=auto`;
      const wRes = await fetch(weatherUrl);
      if(!wRes.ok) throw new Error('Error al obtener datos meteorológicos');
      const w = await wRes.json();
      if(!w || !w.current_weather) throw new Error('Datos de clima no disponibles');

      const temps = w.current_weather.temperature;
      const wind = w.current_weather.windspeed;
      const code = w.current_weather.weathercode;
      const desc = weatherCodeToText(code);

      out.innerHTML = `<div class="weather-card"><h3>${escapeHtml(place.display_name)}</h3>
        <p>Temperatura: <strong>${temps} °C</strong></p>
        <p>Condición: ${escapeHtml(desc)}</p>
        <p>Viento: ${wind} m/s</p>
      </div>`;
    }catch(err){ out.innerHTML = `<p>Error: ${escapeHtml(err.message)}</p>`; }
  };

  container.querySelector('#btnSearch').addEventListener('click', performSearch);
  container.querySelector('#city').addEventListener('keypress', (e)=>{ if(e.key === 'Enter') performSearch(); });
}

function weatherCodeToText(code){
  // Mapa simple de códigos de Open-Meteo
  if(code === 0) return 'Despejado';
  if(code >=1 && code <=3) return 'Parcialmente nublado';
  if(code === 45 || code === 48) return 'Niebla';
  if(code >=51 && code <=67) return 'Llovizna / Lluvia ligera';
  if(code >=71 && code <=77) return 'Nieve';
  if(code >=80 && code <=82) return 'Chubascos';
  if(code >=95 && code <=99) return 'Tormenta eléctrica';
  return 'Condición desconocida';
}

function escapeHtml(s){return String(s).replace(/[&<>\"']/g, c=>({
  '&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[c]));}
