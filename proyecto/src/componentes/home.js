// src/componentes/home.js
export default async function mostrarHome() {
  const appContainer = document.getElementById('app');
  appContainer.innerHTML = '<h2>Cargando películas...</h2>';

  try {
    // 👉 Aquí va la URL de la API
    const url = 'https://ghibliapi.vercel.app/films';
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} - ${response.statusText}`);
    }

    const films = await response.json();

    // Limpiar contenedor
    appContainer.innerHTML = '';

    // Crear una tarjeta por película
    films.forEach((film) => {
      const card = document.createElement('div');
      card.classList.add('app-card');

      card.innerHTML = `
        <h2>${film.title}</h2>
        <p><strong>Título original:</strong> ${film.original_title}</p>
        <p><strong>Director:</strong> ${film.director}</p>
        <p><strong>Año:</strong> ${film.release_date}</p>
        <p><strong>Puntaje:</strong> ${film.rt_score}</p>
        <p><strong>Descripción:</strong> ${film.description}</p>
      `;

      appContainer.appendChild(card);
    });
  } catch (error) {
    console.error('Error al cargar las películas:', error);
    appContainer.innerHTML = `<p>Error al cargar las películas 😢<br>${error.message}</p>`;
  }
}