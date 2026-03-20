class Inicio extends Phaser.Scene{

constructor(){
super("Inicio");
}

preload(){
    this.load.image("fondo","../img/fondo2.png");
    
    this.load.image("pipe","../img/tnt.png");
    this.load.image("button", "../img/boton2.png");
    this.load.spritesheet("bird", "../img/spritesheet.png", {
    frameWidth: 64,
    frameHeight: 64
});
}


create(){

    this.anims.create({
    key: "volar",
    frames: this.anims.generateFrameNumbers("bird", {
        start: 0,
        end: 2
    }),
    frameRate: 10,
    repeat: -1
});

// ACTIVIDAD:

// Cambiar estas posiciones fijas para que se adapten al tamaño del celular

// usando this.scale.width y this.scale.height

this.add.image(200,300,"fondo");

this.add.text(70,200,"El ANGRY BIRD",{
    fontSize:"30px",
    fill:"#ffe100"
});

// ACTIVIDAD:

// Agrega un boton para iniciar el juego, al hacer click en el boton te tiene que llevar a la escena juego

this.add.image(185,400,"button");

this.input.once("pointerdown",()=>{
            this.scene.start("Juego");
        });
    }
}