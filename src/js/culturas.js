// js/culturas.js
// Datos de las 7 culturas mesoamericanas más importantes

export const culturas = {

  olmeca: {
    nombre: "Olmeca",
    periodo: "1500 a.C. – 400 a.C.",
    asentamiento: "Veracruz y Tabasco, México",
    logros: "Cabezas colosales, escritura temprana, juego de pelota",
    datoInteres: "Considerada la 'cultura madre' de toda Mesoamérica",
    artefacto: "Cabeza Colosal Olmeca",
    descripcionArtefacto: "Escultura monumental de basalto que representa a un gobernante olmeca. Se han encontrado 17 en total; la más grande pesa más de 40 toneladas. Fueron talladas sin herramientas de metal.",
    modeloId: "modelo-olmeca",
    escala: "0.04 0.04 0.04",
    posicion: "0.22 0.05 0.08",
  },

  maya: {
    nombre: "Maya",
    periodo: "2000 a.C. – 1500 d.C.",
    asentamiento: "Yucatán, Guatemala, Belice, Honduras, El Salvador",
    logros: "Calendario, escritura jeroglífica, Tikal, Palenque, Chichén Itzá",
    datoInteres: "Tikal y Palenque son Patrimonio de la Humanidad UNESCO",
    artefacto: "Estela Maya",
    descripcionArtefacto: "Monolito de piedra caliza utilizado para registrar fechas, batallas y linajes reales mediante glifos jeroglíficos. Las estelas fueron el principal medio de comunicación histórica maya.",
    modeloId: "modelo-maya",
    escala: "0.04 0.04 0.04",
    posicion: "0.3 -0.05 0.08",
  },

  teotihuacana: {
    nombre: "Teotihuacana",
    periodo: "100 a.C. – 650 d.C.",
    asentamiento: "Valle de México, Estado de México",
    logros: "Pirámides del Sol y la Luna, ciudad más grande de su época",
    datoInteres: "Fue la ciudad más poblada del mundo en el siglo V d.C.",
    artefacto: "Máscara Teotihuacana",
    descripcionArtefacto: "Máscaras rituales elaboradas en piedra verde, obsidiana y concha. Representaban deidades o ancestros y se colocaban sobre los rostros de los difuntos en ceremonias funerarias.",
    modeloId: "modelo-teotihuacana",
    escala: "0.04 0.04 0.04",
    posicion: "-0.12 0.12 0.08",
  },

  zapoteca: {
    nombre: "Zapoteca",
    periodo: "700 a.C. – 700 d.C.",
    asentamiento: "Oaxaca, México",
    logros: "Monte Albán, primera ciudad planificada de Mesoamérica",
    datoInteres: "Monte Albán es Patrimonio de la Humanidad UNESCO desde 1987",
    artefacto: "Urna Funeraria Zapoteca",
    descripcionArtefacto: "Vasija de cerámica colocada en tumbas junto a los difuntos. Representaba a dioses como Cocijo (dios de la lluvia) y servía para acompañar al alma en el inframundo.",
    modeloId: "modelo-zapoteca",
    escala: "0.04 0.04 0.04",
    posicion: "-0.05 0.0 0.08",
  },

  mixteca: {
    nombre: "Mixteca",
    periodo: "900 d.C. – 1521 d.C.",
    asentamiento: "Oaxaca, Puebla y Guerrero, México",
    logros: "Códices pictográficos, orfebrería en oro, mosaicos de turquesa",
    datoInteres: "Sus códices son los manuscritos prehispánicos mejor conservados",
    artefacto: "Dintel de Yaxchilán",
    descripcionArtefacto: "Relieve tallado en piedra caliza que muestra escenas de rituales de sangrado y visiones sagradas. El Dintel 25 representa a la Señora Xoc invocando a un ancestro serpentino.",
    modeloId: "modelo-mixteca",
    escala: "0.04 0.04 0.04",
    posicion: "-0.02 0.07 0.08",
  },

  tolteca: {
    nombre: "Tolteca",
    periodo: "900 d.C. – 1150 d.C.",
    asentamiento: "Tula, Hidalgo, México",
    logros: "Atlantes de Tula, influencia sobre mayas y aztecas",
    datoInteres: "Los Atlantes de Tula miden 4.6 metros de altura",
    artefacto: "Atlante de Tula",
    descripcionArtefacto: "Columnas monumentales en forma de guerreros toltecas que sostenían el techo del Templo de Tlahuizcalpantecuhtli. Portan lanzadardos, bolsas de incienso y mariposas pectorales.",
    modeloId: "modelo-tolteca",
    escala: "0.04 0.04 0.04",
    posicion: "-0.22 0.2 0.08",
  },

  mexica: {
    nombre: "Mexica (Azteca)",
    subtitulo: "Imperio del Valle de México",
    periodo: "1300 d.C. – 1521 d.C.",
    asentamiento: "Tenochtitlán · hoy Ciudad de México",
    logros: "Tenochtitlán, chinampas, calendario, escritura pictográfica",
    datoInteres: "Tenochtitlán era más grande que Londres o París en 1519 — con 200,000 habitantes y acueductos propios",
    artefacto: "Altar Cósmico Mexica",
    descripcionArtefacto: "Plataforma ceremonial que representa la visión del universo azteca: los cuatro rumbos del mundo, el cielo y el inframundo. Era el centro ritual del Templo Mayor en Tenochtitlán.",
    modeloId: "modelo-mexica",
    escala: "0.04 0.04 0.04",
    posicion: "-0.18 0.15 0.08",
  },

};

export function obtenerCultura(id) {
  return culturas[id] || null;
}

export const listaCulturas = Object.keys(culturas);
