function calcularIMC() {
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);

  if (!peso || !altura) {
    alert("Ingresa valores válidos");
    return;
  }

  const imc = peso / (altura * altura);
  const clasificacion = obtenerClasificacion(imc);

  const dato = {
    peso,
    altura,
    imc: imc.toFixed(2),
    clasificacion,
    fecha: new Date().toLocaleString()
  };

  document.getElementById('resultado').innerText =
    `IMC: ${dato.imc} (${clasificacion})`;

  window.api.guardarIMC(dato);
  cargarHistorial();
}

function obtenerClasificacion(imc) {
  if (imc < 18.5) return "Bajo peso";
  if (imc < 25) return "Normal";
  if (imc < 30) return "Sobrepeso";
  return "Obesidad";
}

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

function limpiarHistorial() {
  window.api.borrarHistorial();
  cargarHistorial();
}

window.onload = cargarHistorial;

function irHistorial() {
  window.location.href = "historial.html";
}