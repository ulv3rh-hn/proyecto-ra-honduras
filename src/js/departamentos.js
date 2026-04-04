// js/departamentos.js

export const departamentos = {

  copan: {
    // Info general
    nombre: "Copán",
    atraccion: "Ruinas de Copán",
    descripcion: "Centro arqueológico maya más importante de Honduras.",
    // Info detallada (vista de departamento)
    cabecera: "Santa Rosa de Copán",
    poblacion: "~370,000 habitantes",
    datoInteres: "Patrimonio de la Humanidad UNESCO desde 1980",
    // Asset 3D
    tipo: "modelo3d",
    modeloId: "modelo-copan",
    escala: "0.02 0.02 0.02",
    // Posición en el mapa (x, y en coords MindAR)
    posicion: "-0.384 0 0.05",
  },

  francisco_morazan: {
    nombre: "Francisco Morazán",
    atraccion: "Basílica de Suyapa",
    descripcion: "Capital de Honduras. Sede de la Basílica de Suyapa, patrona de Honduras.",
    cabecera: "Tegucigalpa",
    poblacion: "~1,900,000 habitantes",
    datoInteres: "Tegucigalpa es la capital más alta de Centroamérica",
    tipo: "video",
    videoId: "video-suyapa",
    anchoVideo: "0.18",
    altoVideo: "0.10",
    posicion: "-0.085 -0.13 0.05",
  },

  // Próximos departamentos — agrega contenido cuando tengas los assets
};

export function obtenerDepartamento(id) {
  return departamentos[id] || null;
}
