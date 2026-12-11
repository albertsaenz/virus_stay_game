class Menu extends Phaser.Scene {
    constructor() {
        super({
            key: 'Menu'
        });
    }

    init(data) {
        this.points = 0;

        if(Object.keys(data).length !== 0) {
            this.points = data.points;
        }
    }

    create() {
        const pointsDB = localStorage.getItem('best_points');
        this.betsPoints = (pointsDB !== null) ? pointsDB : 0;

        this.add.image(0, 0, 'fondo').setOrigin(0);

        this.logoMenu = this.add.image(
            this.scale.width/2,
            (this.scale.height/2)-80,
            'logo'
        ).setScale(2).setInteractive();

        this.play = this.add.image(
            this.scale.width/2,
            (this.scale.height/2)+120,
            'play'
        ).setScale(1).setInteractive();
        
        this.pointsText = this.add.bitmapText(
            this.scale.width/2,
            this.scale.height - 160,
            'pixelFont',
            'PUNTOS ' + this.points
        ).setDepth(2).setOrigin(0.5);

        this.bestPointsText = this.add.bitmapText(
            this.scale.width/2,
            this.scale.height - 130,
            'pixelFont',
            'MEJOR  ' + this.betsPoints
        ).setDepth(2).setOrigin(0.5);

        this.play.on(Phaser.Input.Events.POINTER_DOWN, () => {
            this.enterFullscreenOnMobile();

            this.add.tween({
                targets: this.logoMenu,
                ease: 'Bounce.easeIn',
                y: -200,
                duration: 1000
            });
           
            this.add.tween({
                targets: [ this.pointsText, this.bestPointsText,this.play ],
                ease: 'Bounce.easeIn',
                y: 400,
                duration: 1000,
                onComplete: () => {
                    this.scene.start('Play');
                }
            });
        });

        this.play.on(Phaser.Input.Events.POINTER_OVER, () => {
            this.sound.play('menu_clic',{volume: 1,});
        });

        if(Number(this.points) > Number(this.betsPoints)) {
            localStorage.setItem('best_points', this.points);
        }
    }

    /** En móvil, al pulsar jugar se pasa a pantalla completa y horizontal (si el navegador lo permite). */
    enterFullscreenOnMobile() {
        if (!this.sys.game.device.input.touch || this.scale.isFullscreen || !this.scale.fullscreen.available) {
            return;
        }

        // Los navegadores exigen que la pantalla completa se pida al soltar el dedo
        this.input.once(Phaser.Input.Events.POINTER_UP, () => {
            this.scale.once(Phaser.Scale.Events.ENTER_FULLSCREEN, () => {
                if (screen.orientation && screen.orientation.lock) {
                    screen.orientation.lock('landscape').catch(() => {});
                }
            });
            this.scale.startFullscreen();
        });
    }
}

export default Menu;