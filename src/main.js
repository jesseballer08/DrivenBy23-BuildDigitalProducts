import './style.css';
import { createSetup } from './scene/setup.js';
import { createCourt } from './scene/court.js';
import { createStands } from './scene/stands.js';

// Scene, camera, renderer en besturing aanmaken in <div id="app">
const container = document.querySelector('#app');
const { scene, camera, renderer, controls } = createSetup(container);

scene.add(createCourt());
scene.add(createStands());
camera.position.set(0, 40, 60);

// Animatielus: wordt elke frame opnieuw uitgevoerd (ongeveer 60 keer per seconde)
renderer.setAnimationLoop(() => {
  controls.update();
  renderer.render(scene, camera);
});