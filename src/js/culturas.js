// js/culturas.js
// Datos de las 7 culturas mesoamericanas más importantes

export const culturas = {

  olmeca: {
    nombre: "Olmeca",
    periodo: "1500 a.C. – 400 a.C.",
    asentamiento: "Veracruz y Tabasco, México",
    logros: "Cabezas colosales, escritura temprana, juego de pelota",
    datoInteres: "Considerada la 'cultura madre' de toda Mesoamérica",
    modeloId: "modelo-olmeca",
    escala: "0.04 0.04 0.04",
    posicion: "0.22 0.05 0.08",   // Costa del Golfo
  },

  maya: {
    nombre: "Maya",
    periodo: "2000 a.C. – 1500 d.C.",
    asentamiento: "Yucatán, Guatemala, Belice, Honduras, El Salvador",
    logros: "Calendario, escritura jeroglífica, Tikal, Palenque, Chichén Itzá",
    datoInteres: "Tikal y Palenque son Patrimonio de la Humanidad UNESCO",
    modeloId: "modelo-maya",
    escala: "0.04 0.04 0.04",
    posicion: "0.3 -0.05 0.08",   // Península de Yucatán / Guatemala
  },

  teotihuacana: {
    nombre: "Teotihuacana",
    periodo: "100 a.C. – 650 d.C.",
    asentamiento: "Valle de México, Estado de México",
    logros: "Pirámides del Sol y la Luna, ciudad más grande de su época",
    datoInteres: "Fue la ciudad más poblada del mundo en el siglo V d.C.",
    modeloId: "modelo-teotihuacana",
    escala: "0.04 0.04 0.04",
    posicion: "-0.12 0.12 0.08",  // Valle de México
  },

  zapoteca: {
    nombre: "Zapoteca",
    periodo: "700 a.C. – 700 d.C.",
    asentamiento: "Oaxaca, México",
    logros: "Monte Albán, primera ciudad planificada de Mesoamérica",
    datoInteres: "Monte Albán es Patrimonio de la Humanidad UNESCO desde 1987",
    modeloId: "modelo-zapoteca",
    escala: "0.04 0.04 0.04",
    posicion: "-0.05 0.0 0.08",   // Oaxaca
  },

  mixteca: {
    nombre: "Mixteca",
    periodo: "900 d.C. – 1521 d.C.",
    asentamiento: "Oaxaca, Puebla y Guerrero, México",
    logros: "Códices pictográficos, orfebrería en oro, mosaicos de turquesa",
    datoInteres: "Sus códices son los manuscritos prehispánicos mejor conservados",
    modeloId: "modelo-mixteca",
    escala: "0.04 0.04 0.04",
    posicion: "-0.02 0.07 0.08",  // Oaxaca-Puebla
  },

  tolteca: {
    nombre: "Tolteca",
    periodo: "900 d.C. – 1150 d.C.",
    asentamiento: "Tula, Hidalgo, México",
    logros: "Atlantes de Tula, influencia sobre mayas y aztecas",
    datoInteres: "Los Atlantes de Tula miden 4.6 metros de altura",
    modeloId: "modelo-tolteca",
    escala: "0.04 0.04 0.04",
    posicion: "-0.22 0.2 0.08",   // Hidalgo
  },

  mexica: {
    nombre: "Mexica (Azteca)",
    subtitulo: "Imperio del Valle de México",
    periodo: "1300 d.C. – 1521 d.C.",
    asentamiento: "Tenochtitlán · hoy Ciudad de México",
    logros: "Tenochtitlán, chinampas, calendario, escritura pictográfica",
    datoInteres: "Tenochtitlán era más grande que Londres o París en 1519 — con 200,000 habitantes y acueductos propios",
    etiquetaModelo: "Altar Cósmico Mexica",
    modeloId: "modelo-mexica",
    escala: "0.04 0.04 0.04",
    posicion: "-0.18 0.15 0.08",
  },

};

export function obtenerCultura(id) {
  return culturas[id] || null;
}

export const listaCulturas = Object.keys(culturas);
