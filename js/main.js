const canvas = document.getElementsById("game");
const ctx = canvas.getContext("2d");

canvas.width = 900;
canvas.height = 600;

const keys = {};

window.addEventListener("keydown",(e)=>{

    keys[e.key.toLowerCase()] = true;

});

window.addEventListener("keyup", (e)=>{

    keys[e.key.toLowerCase()] = false;

});

const player = new player(
    canvas.width/2,
    canvas.height/2
);

//atualização
function update(){
   
    player.update(keys, canvas);

}