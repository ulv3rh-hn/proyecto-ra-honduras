// js/paises.js
// Datos de los países de Centroamérica con sus culturas mesoamericanas asociadas

export const paises = {

  mexico: {
    nombre: "México",
    capital: "Ciudad de México",
    culturaAsociada: "Mexica, Teotihuacana, Tolteca, Zapoteca",
    datoInteres: "Sede de la mayoría de las culturas mesoamericanas",
    modeloId: "bandera-mexico",
    escala: "0.08 0.08 0.08",
    posicion: "-0.28 0.2 0.1",
  },

  guatemala: {
    nombre: "Guatemala",
    capital: "Ciudad de Guatemala",
    culturaAsociada: "Maya (Tikal, Quiriguá)",
    datoInteres: "Tikal es Patrimonio de la Humanidad UNESCO",
    modeloId: "bandera-guatemala",
    escala: "0.08 0.08 0.08",
    posicion: "0.02 -0.08 0.1",
  },

  honduras: {
    nombre: "Honduras",
    capital: "Tegucigalpa",
    culturaAsociada: "Maya (Copán)",
    datoInteres: "Copán es uno de los sitios mayas más importantes del mundo",
    modeloId: "bandera-honduras",
    escala: "0.08 0.08 0.08",
    posicion: "0.14 -0.18 0.1",
  },

  el_salvador: {
    nombre: "El Salvador",
    capital: "San Salvador",
    culturaAsociada: "Maya, Lenca, Pipil",
    datoInteres: "Joya de Cerén es el 'Pompeya de América' — Patrimonio UNESCO",
    modeloId: "bandera-elsalvador",
    escala: "0.08 0.08 0.08",
    posicion: "0.06 -0.22 0.1",
  },

  nicaragua: {
    nombre: "Nicaragua",
    capital: "Managua",
    culturaAsociada: "Chorotega, Nicarao",
    datoInteres: "Las Huellas de Acahualinca son las huellas humanas más antiguas de Centroamérica",
    modeloId: "bandera-nicaragua",
    escala: "0.08 0.08 0.08",
    posicion: "0.12 -0.32 0.1",
  },

  costa_rica: {
    nombre: "Costa Rica",
    capital: "San José",
    culturaAsociada: "Boruca, Chorotega",
    datoInteres: "Las Esferas de Piedra son un misterio arqueológico — Patrimonio UNESCO",
    modeloId: "bandera-costarica",
    escala: "0.08 0.08 0.08",
    posicion: "0.08 -0.42 0.1",
  },

};

export function obtenerPais(id) {
  return paises[id] || null;
}

export const listaPaises = Object.keys(paises);
