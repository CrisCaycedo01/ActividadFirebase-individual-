export default async function mostrarHome() {
  const appContainer = document.getElementById('app');
  appContainer.innerHTML = '<h2>Cargando proyectos...</h2>';

  try {
    const url = 'https://github.com/CrisCaycedo01/ActividadFirebase-individual-';
    console.log('Llamando a:', url);

    const response = await fetch(url);

    // Si hay 404/500, lo forzamos a error
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} - ${response.statusText}`);
    }

    let proyectos;
    try {
      proyectos = await response.json();
    } catch (e) {
      throw new Error('La respuesta NO es JSON válido');
    }

    appContainer.innerHTML = '';

    proyectos.forEach((proyecto) => {
      const card = document.createElement('div');
      card.classList.add('app-card');

      card.innerHTML = `
        <img src="${proyecto.icono}" alt="Icono de ${proyecto.nombreapp}" />
        <div class="app-info">
          <h2>${proyecto.nombreapp}</h2>
          <p><strong>Descripción:</strong> ${proyecto.descripcion}</p>
          <p><strong>Integrantes:</strong> ${proyecto.integrantes.join(', ')}</p>
          <p><strong>Actividad:</strong> ${proyecto.actividad}</p>
          <p><a href="${proyecto.url}" target="_blank">Ver archivos</a></p>
        </div>
      `;

      appContainer.appendChild(card);
    });
  } catch (error) {
    console.error('Error al cargar los datos:', error);
    appContainer.innerHTML = `<p>Error al cargar los proyectos 😢<br>${error.message}</p>`;
  }
}