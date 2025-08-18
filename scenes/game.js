export default class game extends Phaser.Scene {
  constructor() {

    super("game");
  }

  init() {

  }

  preload() {
    // load assets
    this.load.image("sky", "public/assets/space3.png");
    this.load.image("logo", "public/assets/phaser3-logo.png");
    this.load.image("red", "public/assets/particles/red.png");
  }

  create() {
    // create game objects
    this.add.image(400, 300, "sky");

    this.ball = this.physics.add.image(400, 300, "red").setScale(0.5);
    this.ball.setVelocity(100, 400);
    this.ball.setBounce(1, 1);
    this.ball.setCollideWorldBounds(true);
    this.ball.body.onWorldBounds = true; // Activa el evento para la bola

    this.physics.world.on('worldbounds', (body, up, down, left, right) => {
      if (body.gameObject === this.ball && down) {
        // Aquí la bola tocó la parte inferior
        this.ball.destroy();
        this.add.text(400, 300, `GAME OVER: YOU LOSE`, {
          fontSize: "32px",
          fill: "#fff",
        }).setOrigin(0.5, 0.5)
        // Puedes reiniciar la bola, restar vidas, etc.
        this.time.delayedCall(3000, () => { // garantiza que si el collectable deja de rebotar sea eliminado despues de un tiempo
          this.scene.restart()
        });
      }
      if (body.gameObject === this.ball && up) {
        this.ball.setVelocity(0, 0)
        this.add.text(400, 300, `GAME OVER: YOU WIN`, {
          fontSize: "32px",
          fill: "#fff",
        }).setOrigin(0.5, 0.5)
        // Puedes reiniciar la bola, restar vidas, etc.
        this.time.delayedCall(3000, () => { // garantiza que si el collectable deja de rebotar sea eliminado despues de un tiempo
          this.scene.restart()
        });
      }
    });

    this.pala = this.physics.add.image(400, 500, "logo").setScale(0.5);
    this.pala.body.allowGravity = false;
    this.pala.setCollideWorldBounds(true);
    this.pala.setImmovable(true);

    this.physics.add.collider(
      this.ball,
      this.pala,
      this.rebote,
      null,
      this
    );

    this.obstaculo = this.physics.add.staticGroup();

    this.crearObs();

    this.obstaculo.create(0, 100, "logo").setScale(0.5).setTint(0xed2222);
    this.obstaculo.create(120, 100, "logo").setScale(0.5).setTint(0xed2222);
    this.obstaculo.create(270, 100, "logo").setScale(0.5).setTint(0xed2222);
    this.obstaculo.create(350, 100, "logo").setScale(0.5).setTint(0xed2222);
    this.obstaculo.create(480, 100, "logo").setScale(0.5).setTint(0xed2222);
    this.obstaculo.create(590, 100, "logo").setScale(0.5).setTint(0xed2222);

    this.physics.add.collider(
      this.ball,
      this.obstaculo,
      this.destruirObs,
      null,
      this
    );

    this.cursors = this.input.keyboard.createCursorKeys();
    this.keysA = this.input.keyboard.addKeys("A");
    this.keysD = this.input.keyboard.addKeys("D");
  }

  update() {
    // update game objects

    if (this.cursors.left.isDown || this.keysA.A.isDown) {
      this.pala.setVelocityX(-400);
    } else if (this.cursors.right.isDown || this.keysD.D.isDown) {
      this.pala.setVelocityX(400);
    } else {
      this.pala.setVelocityX(0);
    }
  }
  destruirObs(ball, obstaculo) {
    obstaculo.destroy();
    this.ball.setVelocityY(400)
  }

  crearObs() {
    let f = Phaser.Math.Between(5, 15); // Número entero entre 0 y 10 (incluidos)
    for (let i = 0; i < f; i++) {
      let x = Phaser.Math.Between(50, 750); // posición X aleatoria
      let y = Phaser.Math.Between(50, 200); // posición Y aleatoria
      let color = Phaser.Math.Between(0x000000, 0xffffff); // color aleatorio
      this.obstaculo.create(x, y, "logo").setScale(0.5).setTint(color);
    }
  }

  rebote(ball, pala) {
    if (ball.body.bottom <= pala.body.top + 5) { // margen de 5 píxeles
      let x = Phaser.Math.Between(-250, 250);
      ball.setVelocity(x, -400);
    } else {
      if (ball.body.right <= pala.body.left + 5) { // margen de 5 píxeles
        let x = Phaser.Math.Between(-250, -500);
        ball.setVelocity(x, -100);
      } else {
        if (ball.body.left >= pala.body.right - 5) { // margen de 5 píxeles
          let x = Phaser.Math.Between(250, 500);
          ball.setVelocity(x, -100);
        }
      }
    }
  }
}
