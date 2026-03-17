const { contextBridge } = require('electron');
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'data.json');

contextBridge.exposeInMainWorld('api', {
  guardarIMC: (dato) => {
    let datos = [];

    if (fs.existsSync(dataPath)) {
      datos = JSON.parse(fs.readFileSync(dataPath));
    }

    datos.push(dato);
    fs.writeFileSync(dataPath, JSON.stringify(datos, null, 2));
  },

  obtenerHistorial: () => {
    if (fs.existsSync(dataPath)) {
      return JSON.parse(fs.readFileSync(dataPath));
    }
    return [];
  },

  borrarHistorial: () => {
    fs.writeFileSync(dataPath, JSON.stringify([], null, 2));
  }
});