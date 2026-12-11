class UI extends Phaser.Scene {
    constructor() {
        super({key: 'UI'});
    }
    
    init() {
        this.scene.moveUp();
        this.actual_points = 0;
        // Estado compartido de los controles táctiles; lo lee Persona en cada frame
        this.registry.set('touch', { left: false, right: false, jump: false });
    }

    create() {
        this.groupLife = this.add.group({
            key: 'heart',
            repeat: 2,
            setXY: {
                x: 40,
                y: 20,
                stepX: 25
            },
            setScale:{
                x:1.06
            }
        });

        this.points = this.add.bitmapText(
            this.scale.width - 40,
            20,
            'pixelFont',
            Phaser.Utils.String.Pad('0', 6, '0', 1)
        ).setOrigin(1, 0).setTint(0xffffff);

        // Eventos
        this.registry.events.on('remove_life', () => {
            this.groupLife.getChildren()[this.groupLife.getChildren().length - 1].destroy();
        });
        this.registry.events.on('add_life', () => {

            this.corazon=this.groupLife.getChildren()[this.groupLife.getChildren().length - 1];
            this.groupLife.create(this.corazon.x+25,this.corazon.y,'heart');
        });

        this.registry.events.on('game_over', () => {
            
            this.sound.play('game_over',{volume: 0.08,});
            this.registry.events.removeAllListeners();
            this.scene.start('Menu', {points: this.actual_points});
        });

        this.registry.events.on('update_points', () => {
            this.actual_points += 10;
            this.points.setText(Phaser.Utils.String.Pad(this.actual_points, 6, '0', 1));
        });

        // Controles táctiles solo en dispositivos con pantalla táctil
        if (this.sys.game.device.input.touch) {
            this.createTouchControls();
        }
    }

    createTouchControls() {
        const touch = this.registry.get('touch');
        const y = this.scale.height - 45;

        this.createTouchButton(45, y, '◀', (pressed) => { touch.left = pressed; });
        this.createTouchButton(115, y, '▶', (pressed) => { touch.right = pressed; });
        this.createTouchButton(this.scale.width - 45, y, '▲', (pressed) => {
            if (pressed) {
                touch.jump = true;
            }
        });
    }

    createTouchButton(x, y, label, onChange) {
        const button = this.add.circle(x, y, 30, 0xffffff, 0.2)
            .setStrokeStyle(2, 0xffffff, 0.6)
            .setDepth(10)
            .setInteractive();

        this.add.text(x, y, label, {
            fontFamily: 'monospace',
            fontSize: '26px',
            fontStyle: 'bold',
            color: '#ffffff'
        }).setOrigin(0.5).setAlpha(0.85).setDepth(11);

        const press = () => {
            button.setFillStyle(0xffffff, 0.45);
            onChange(true);
        };
        const release = () => {
            button.setFillStyle(0xffffff, 0.2);
            onChange(false);
        };

        button.on(Phaser.Input.Events.POINTER_DOWN, press);
        // Permite deslizar el dedo de un botón a otro sin levantarlo
        button.on(Phaser.Input.Events.POINTER_OVER, (pointer) => {
            if (pointer.isDown) {
                press();
            }
        });
        button.on(Phaser.Input.Events.POINTER_UP, release);
        button.on(Phaser.Input.Events.POINTER_OUT, release);
    }
}

export default UI;