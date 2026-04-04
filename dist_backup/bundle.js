/******/ (() => { // webpackBootstrap
/******/ 	"use strict";

;// ./js/departamentos.js
// js/departamentos.js

const departamentos = {
  copan: {
    nombre: "Copán",
    atraccion: "Ruinas de Copán",
    modelo3d: "assets/Modelos-3d/copan_stela_cast.glb",
    descripcion: "Centro arqueológico maya más importante de Honduras. Famoso por sus estelas talladas.",
  },
  
  francisco_morazan: {
    nombre: "Francisco Morazán",
    atraccion: "Tegucigalpa - Capital",
    modelo3d: "assets/modelos-3d/palacio-tegucigalpa.glb",
    textura: "/assets/texturas/concreto-moderno.jpg",
    descripcion: "Capital de Honduras. Centro administrativo y cultural del país.",
    coordenadas: {
      x: 0.5,
      y: -0.5,
      z: -6,
      escala: 2,
      rotacion: Math.PI / 4
    },
    color: "#FFD700"
  },

  comayagua: {
    nombre: "Comayagua",
    atraccion: "Catedral Metropolitana",
    modelo3d: "/assets/modelos-3d/catedral-comayagua.glb",
    descripcion: "Una de las catedrales más antiguas de América Latina. Construida en 1685.",
    coordenadas: {
      x: -0.5,
      y: -1,
      z: -5.5,
      escala: 1.8,
      rotacion: Math.PI / 6
    },
    color: "#DC143C"
  },

  // Agregar más departamentos...
};

function obtenerDepartamento(id) {
  return departamentos[id] || null;
}
;// ./js/components.js


// Componente A-Frame para mostrar info cuando MindAR detecta la imagen
AFRAME.registerComponent('xr-image-tracker', {
  schema: {
    departamentoId: { type: 'string' }
  },

  init: function () {
    const el = this.el;
    const data = this.data;

    const infoPanel = document.getElementById('info-panel');
    const instructionPanel = document.getElementById('scanning-instruction');
    const tituloAtraccion = document.getElementById('nombre-atracion');
    const descripcionAtraccion = document.getElementById('descripcion-atracion');

    const infoDepto = obtenerDepartamento(data.departamentoId);

    // MindAR usa "targetFound" en lugar de "xrimagefound"
    el.addEventListener('targetFound', () => {
      console.log(`✅ Marcador encontrado: ${data.departamentoId}`);
      instructionPanel.style.display = 'none';
      infoPanel.style.display = 'block';

      if (infoDepto) {
        tituloAtraccion.textContent = `${infoDepto.nombre}: ${infoDepto.atraccion}`;
        descripcionAtraccion.textContent = infoDepto.descripcion;
      }
    });

    // MindAR usa "targetLost" en lugar de "xrimagelost"
    el.addEventListener('targetLost', () => {
      console.log(`❌ Marcador perdido: ${data.departamentoId}`);
      instructionPanel.style.display = 'block';
      infoPanel.style.display = 'none';
    });
  }
});

;// ./.expanse.json
const _expanse_namespaceObject = /*#__PURE__*/JSON.parse('{"objects":{"47699d9e-18a5-4f88-a4f9-b8be92e8f74a":{"components":{},"geometry":null,"id":"47699d9e-18a5-4f88-a4f9-b8be92e8f74a","light":{"type":"ambient"},"material":null,"name":"Ambient Light","position":[10,5,5],"rotation":[0,0,0,1],"scale":[1,1,1],"parentId":"88453035-dc0f-486d-868a-8ff7c2fda864","order":0.4038940050501252},"729478ae-d067-4e0c-a753-66c2e9efb625":{"components":{},"geometry":{"depth":1,"height":1,"type":"box","width":1},"id":"729478ae-d067-4e0c-a753-66c2e9efb625","material":{"color":"#5577ff","type":"basic","textureFiltering":"sharp"},"name":"Box","position":[0,0.5,0],"rotation":[0,0,0,1],"scale":[1,1,1],"parentId":"88453035-dc0f-486d-868a-8ff7c2fda864","order":1.4038940050501252},"a608ddd9-9379-464d-966f-5d8d8674c83c":{"camera":{"type":"perspective","xr":{"desktop":"3D","xrCameraType":"3dOnly","headset":"disabled"}},"components":{},"geometry":null,"id":"a608ddd9-9379-464d-966f-5d8d8674c83c","material":null,"name":"Camera","position":[0,5,5],"rotation":[-1.8412919444518387e-17,0.9537169517857893,-0.30070579621354565,-5.839832572618051e-17],"scale":[0.9999998646558023,0.9999999931513284,0.9999998715044741],"parentId":"88453035-dc0f-486d-868a-8ff7c2fda864","order":1.0308214152219775},"ac1989e3-3b71-49e2-a05f-e682aeb18c36":{"components":{},"geometry":null,"id":"ac1989e3-3b71-49e2-a05f-e682aeb18c36","light":{"intensity":1,"type":"directional"},"material":null,"name":"Directional Light","position":[20,20,10],"rotation":[0,0,0,1],"scale":[1,1,1],"parentId":"88453035-dc0f-486d-868a-8ff7c2fda864","order":0.6644431107322474}},"spaces":{"88453035-dc0f-486d-868a-8ff7c2fda864":{"id":"88453035-dc0f-486d-868a-8ff7c2fda864","name":"Default","activeCamera":"a608ddd9-9379-464d-966f-5d8d8674c83c","reflections":{"type":"url","url":"https://cdn.8thwall.com/web/assets/envmap/basic_env_map-m9hqpneh.jpg"}}},"entrySpaceId":"88453035-dc0f-486d-868a-8ff7c2fda864","runtimeVersion":{"type":"version","level":"major","major":2,"minor":0,"patch":0}}');
;// ./entry.js





delete _expanse_namespaceObject.history
delete _expanse_namespaceObject.historyVersion

if (window.ecs) { window.ecs.application.init(_expanse_namespaceObject) }

if (false) // removed by dead control flow
{}
/******/ })()
;