import Bootloader from './Bootloader.js';
import Play from './scenes/Play.js';
import Menu from './scenes/Menu.js';
import UI from './scenes/UI.js';
const config = {
    title: "CVGame",
    version: "1.0.0",
    type: Phaser.AUTO,
    scale: {
        parent: "phaser_container",
        width: 640,
        height: 360,
        // FIT mantiene la proporción 16:9 y escala el juego al tamaño de la ventana
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        expandParent: false,
        fullscreenTarget: "phaser_container"
    },
    input: {
        // Varios dedos a la vez para los controles táctiles (moverse + saltar)
        activePointers: 3
    },
    backgroundColor: "#10375c",
    pixelArt: true,
    physics: {
        default: "arcade",
        "arcade": {
            gravity: {
                y: 2000
            },
        }
    },
    scene: [
        Bootloader,
        UI,
        Play,
        Menu
    ]
};
new Phaser.Game(config);