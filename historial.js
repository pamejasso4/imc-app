function cargarHistorial() {
  const historial = window.api.obtenerHistorial();
  const contenedor = document.getElementById('historial');

  contenedor.innerHTML = '';

  historial.slice().reverse().forEach(item => {
    const div = document.createElement('div');

    let clase = '';
    if (item.clasificacion === "Bajo peso") clase = 'bajo';
    else if (item.clasificacion === "Normal") clase = 'normal';
    else if (item.clasificacion === "Sobrepeso") clase = 'sobrepeso';
    else clase = 'obesidad';

    div.className = `card ${clase}`;
    div.innerHTML = `
      <strong>${item.imc}</strong> (${item.clasificacion})<br>
      <small>${item.fecha}</small>
    `;

    contenedor.appendChild(div);
  });
}

function volver() {
  window.location.href = "index.html";
}

function limpiarHistorial() {
  window.api.borrarHistorial();
  cargarHistorial();
}

window.onload = cargarHistorial;