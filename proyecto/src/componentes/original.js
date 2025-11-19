import { db } from '../firebaseConfig.js';
import { collection, addDoc } from 'firebase/firestore';

export default function mostrarOriginal() {
  // Objeto base
  let app = {
    nombreapp: 'Studio Gibli App',
    descripcion: 'App educativa para analizar películas de Studio Ghibli: muestra datos desde la API, permite a estudiantes escribir reseñas, temas aprendidos y guardar su análisis en Firebase como portafolio.',
    icono: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Ficonos8.es%2Ficons%2Fset%2Fghibli&psig=AOvVaw3B0_3lNhZH0Qs4Pq1uQbM8&ust=1763664494130000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKDB-a_w_pADFQAAAAAdAAAAABAE',
    integrantes: ['Crishtian Caycedo'],
    actividad: 'Capacitor Firebase',
    url: 'https://drive.google.com/file/d/1Kl97mmRESu2GWPztzK2XdMvNR68vMQ00/view?usp=drive_link'
  };

  // Contenedor principal
  const contenedor = document.getElementById('app');
  contenedor.innerHTML = '';

  // Crear formulario y salida
  const form = document.createElement('div');
  const resultado = document.createElement('pre');
  resultado.textContent = JSON.stringify(app, null, 2);

  // Campos a editar
  const campos = [
    { key: 'nombreapp', label: 'Nombre de la app' },
    { key: 'descripcion', label: 'Descripción' },
    { key: 'icono', label: 'URL del ícono' },
    { key: 'actividad', label: 'Actividad' },
    { key: 'url', label: 'URL del proyecto' }
  ];

  // Crear inputs y etiquetas <p>
  campos.forEach(({ key, label }) => {
    const p = document.createElement('p');
    p.textContent = label;

    const input = document.createElement('input');
    input.placeholder = label;
    input.value = app[key];

    input.oninput = () => {
      app[key] = input.value;
      resultado.textContent = JSON.stringify(app, null, 2);
    };

    form.appendChild(p);
    form.appendChild(input);
  });

  // Campo especial: integrantes
  const pIntegrantes = document.createElement('p');
  pIntegrantes.textContent = 'Integrantes (separados por coma):';

  const integrantesInput = document.createElement('input');
  integrantesInput.value = app.integrantes.join(', ');
  integrantesInput.placeholder = 'Integrantes (separados por coma):';

  integrantesInput.oninput = () => {
    app.integrantes = integrantesInput.value
      .split(',')
      .map((i) => i.trim());

    resultado.textContent = JSON.stringify(app, null, 2);
  };

  form.appendChild(pIntegrantes);
  form.appendChild(integrantesInput);

  // 🔘 Botón para guardar en Firebase
  const botonGuardar = document.createElement('button');
  botonGuardar.textContent = 'Guardar en Firebase';

  botonGuardar.onclick = async () => {
    try {
      await addDoc(collection(db, 'proyectos'), app);
      alert('✅ Datos guardados correctamente en Firebase!');
    } catch (error) {
      console.error('Error al guardar en Firebase:', error);
      alert('❌ Ocurrió un error al guardar en Firebase.');
    }
  };

  form.appendChild(botonGuardar);

  // Agregar todo al contenedor
  contenedor.appendChild(form);
  contenedor.appendChild(resultado);
}