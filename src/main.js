import * as THREE from 'three';
import './style.css';
import { createSetup } from './scene/setup.js';

// Scene, camera, renderer en besturing aanmaken in <div id="app">
const container = document.querySelector('#app');
const { scene, camera, renderer, controls } = createSetup(container);

// Testkubus: een doos van 1 x 1 x 1 in het midden van de scène.
// Deze verwijderen we in issue #4 als het basketbalveld er komt.
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshNormalMaterial();
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// Animatielus: wordt elke frame opnieuw uitgevoerd (ongeveer 60 keer per seconde)
renderer.setAnimationLoop(() => {
  controls.update();
  renderer.render(scene, camera);
});