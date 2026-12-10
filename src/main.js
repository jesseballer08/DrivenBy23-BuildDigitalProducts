import './style.css';
import { createSetup } from './scene/setup.js';
import { createCourt } from './scene/court.js';

// Scene, camera, renderer en besturing aanmaken in <div id="app">
const container = document.querySelector('#app');
const { scene, camera, renderer, controls } = createSetup(container);

scene.add(createCourt());
camera.position.set(0, 22, 32);

// Animatielus: wordt elke frame opnieuw uitgevoerd (ongeveer 60 keer per seconde)
renderer.setAnimationLoop(() => {
  controls.update();
  renderer.render(scene, camera);
});