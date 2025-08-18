export default class Game extends Phaser.Scene {
    constructor() {
        super("game");
    }

    preload() {
        this.load.image("plataforma", "./public/assets/plataformaa.png");
        this.load.image("obstaculo", "./public/assets/obstaculo.png");
        this.load.image("pelota", "./public/assets/pelota.png");
        this.load.image("fondo", "./public/assets/fondo.jpg");

    }

    create() {

        //fondo

        let bg = this.add.image(0, 0, "fondo").setOrigin(0, 0);
        bg.displayWidth = this.sys.game.config.width;
        bg.displayHeight = this.sys.game.config.height;
        bg.setDepth(-1);

        // pala
        this.paddle = this.physics.add.image(400, 550, "plataforma").setImmovable();
        this.paddle.body.allowGravity = false;
        this.paddle.setCollideWorldBounds(true);
        this.paddle.setScale(0.1);

        // pelota
        this.ball = this.physics.add.image(400, 500, "pelota");
        this.ball.setCollideWorldBounds(true);
        this.ball.setBounce(1);
        this.ball.setVelocity(300, -400);
        this.ball.setScale(0.1);

        // obstáculo
        this.block = this.physics.add.staticImage(400, 200, "obstaculo");
        this.block.setScale(0.2);
        this.blocks = this.physics.add.staticGroup(); // grupo de obstáculos
        let rows = 5;      // cantidad de filas
        let cols = 8;      // cantidad de columnas
        let startX = 100;  // posición inicial X
        let startY = 100;  // posición inicial Y
        let spacingX = 80; // separación horizontal
        let spacingY = 40; // separación vertical

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                let block = this.blocks.create(startX + col * spacingX, startY + row * spacingY, "obstaculo");
                block.setScale(0.2).refreshBody(); // refreshBody necesario al cambiar escala
            }
        }


        // Colisiones
        this.physics.add.collider(this.ball, this.paddle);
        this.physics.add.collider(this.ball, this.blocks, (ball, block) => {
            block.destroy(); // destruir obstáculo al colisionar
        });


        // controles
        this.cursors = this.input.keyboard.createCursorKeys();
    }

    update() {
        if (this.cursors.left.isDown) {
            this.paddle.setVelocityX(-300);
        } else if (this.cursors.right.isDown) {
            this.paddle.setVelocityX(300);
        } else {
            this.paddle.setVelocityX(0);
        }
    }
}