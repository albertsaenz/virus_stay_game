class Persona extends Phaser.GameObjects.Sprite {
    constructor(config) {
        super(config.scene, config.x, config.y, "persona");

        this.scene = config.scene;
        this.scene.add.existing(this);
        this.scene.physics.world.enable(this);
        this.setScale(2.3);
        this.body.setSize(15, 28);
        this.body.setOffset(7, 4);

        this.body.setBounce(0.2);
        this.body.setCollideWorldBounds(true);
        this.jumping = false;
        this.atack = false;

        this.anims.play("persona_idle");
        this.prevMov = "persona_idle";

        this.hitDelay = false;
        this.cursor = this.scene.input.keyboard.createCursorKeys();
        // Teclas alternativas: A/D para moverse, W o espacio para saltar
        this.keys = this.scene.input.keyboard.addKeys({
            left: "A",
            right: "D",
            up: "W",
            space: "SPACE",
        });
        this.life = 3;
    }

    plataforma() {
        this.jumping = false;
    }

    /** Junta teclado y controles táctiles (estos los pone la escena UI en el registry). */
    readInput() {
        const touch = this.scene.registry.get("touch") || {};
        const JustDown = Phaser.Input.Keyboard.JustDown;

        // Se evalúan todas las teclas para que JustDown se reinicie en cada una
        const jumpKeys = [
            JustDown(this.cursor.up),
            JustDown(this.keys.up),
            JustDown(this.keys.space),
        ];
        const jump = jumpKeys.some(Boolean) || touch.jump === true;
        // El salto táctil es un pulso: se consume en este frame
        touch.jump = false;

        return {
            left: this.cursor.left.isDown || this.keys.left.isDown || touch.left === true,
            right: this.cursor.right.isDown || this.keys.right.isDown || touch.right === true,
            jump,
        };
    }

    update() {
        const input = this.readInput();

        if (input.left) {
            this.body.setVelocityX(-200);
            this.flipX = true;
            this.body.setSize(15, 28);
            this.body.setOffset(10, 4);
            if (this.prevMov !== "left" && !this.jumping) {
                this.prevMov = "left";
                this.anims.play("persona_walk");
            }
        } else if (input.right) {
            this.body.setVelocityX(200);
            this.flipX = false;
            this.body.setSize(15, 28);
            this.body.setOffset(7, 4);
            if (this.prevMov !== "right" && !this.jumping) {
                this.prevMov = "right";
                this.anims.play("persona_walk");
            }
        } else {
            this.body.setVelocityX(0);
            if (this.prevMov !== "persona_idle" && !this.jumping) {
                this.prevMov = "persona_idle";
                this.anims.play("persona_idle");
            }
        }

        if (
            input.jump &&
            !this.jumping &&
            this.body.blocked.down
        ) {
            this.jumping = true;
            this.body.setVelocityY(-560);
            if (this.prevMov !== "jump") {
                this.prevMov = "jump";
                this.anims.play("persona_jump");
            }
        } else if (this.body.blocked.down) {
            this.jumping = false;
        }
    }

    covidCollision() {
        if (!this.hitDelay) {
            this.hitDelay = true;

            this.scene.sound.play("hit", { volume: 0.03 });
            this.life--;
            this.scene.registry.events.emit("remove_life");

            if (this.life === 0) {
                this.scene.registry.events.emit("game_over");
            }

            this.setTint(0x1abc9c);
            this.scene.time.addEvent({
                delay: 600,
                callback: () => {
                    this.hitDelay = false;
                    this.clearTint();
                },
            });
        }
    }

    pildoraCollision() {
        if (this.life < 3) {
            this.life++;
            this.scene.registry.events.emit("add_life");
        } else if (this.life >= 3) {
        }
    }
}

export default Persona;
