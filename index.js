const tabuleiroJogo = document.querySelector("#tabuleiroJogo");
const ctx = tabuleiroJogo.getContext("2d");
const pontuacaoTexto = document.querySelector("#pontuacaoTexto");
const resetBtn = document.querySelector("#resetBtn");
const widthJogo = tabuleiroJogo.width;
const heightJogo = tabuleiroJogo.height;
const tabuleiroFundo = "#CCCCFF";
const raquete1Cor = "lightblue";
const raquete2Cor = "lightpink";
const raqueteBorda = "black";
const bolaCor = "yellow";
const bolaBordaCor = "black";
const bolaRaio = 12.5;
const raqueteVelocidade = 50;

let intervaloID;
let bolaVelocidade = 1;
let bolaX = widthJogo / 2;
let bolaY = heightJogo / 2;
let bolaXDirecao = 0;
let bolaYDirecao = 0;
let jogador1Pontuacao = 0;
let jogador2Pontuacao = 0;
let raquete1 = {
    width: 25,
    height: 100,
    x: 0,
    y: 0
};
let raquete2 = {
    width: 25,
    height: 100,
    x: widthJogo - 25,
    y: 0
};

window.addEventListener("keydown", mudarDirecao);
resetBtn.addEventListener("click", resetJogo);

jogoInicio();

function jogoInicio() {
    criarBola();
    proxCiclo();
}

function proxCiclo() {
    intervaloID = setTimeout(() => {
        limparTela();
        desenharRaquetes();
        moverBola();
        desenharBola();
        checarColisao();
        proxCiclo();
    }, 10);
}

function limparTela() {
    ctx.fillStyle = tabuleiroFundo;
    ctx.fillRect(0, 0, widthJogo, heightJogo);
}

function desenharRaquetes() {
    ctx.strokeStyle = raqueteBorda;

    ctx.fillStyle = raquete1Cor;
    ctx.fillRect(raquete1.x, raquete1.y, raquete1.width, raquete1.height);
    ctx.strokeRect(raquete1.x, raquete1.y, raquete1.width, raquete1.height);

    ctx.fillStyle = raquete2Cor;
    ctx.fillRect(raquete2.x, raquete2.y, raquete2.width, raquete2.height);
    ctx.strokeRect(raquete2.x, raquete2.y, raquete2.width, raquete2.height);
}

function criarBola() { 
    bolaVelocidade = 1;
    if(Math.round(Math.random()) == 1){
        bolaXDirecao = 1;
    }
    else{
        bolaXDirecao = -1;
    }
    if(Math.round(Math.random()) == 1){
        bolaYDirecao = 1;
    }
    else{
        bolaYDirecao = -1;
    }
    bolaX = widthJogo / 2;
    bolaY = heightJogo / 2;
    desenharBola();
}

function moverBola() { 
    bolaX += (bolaVelocidade * bolaXDirecao);
    bolaY += (bolaVelocidade * bolaYDirecao);
}

function desenharBola() { 
    ctx.fillStyle = bolaCor;
    ctx.strokeStyle = bolaBordaCor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bolaX, bolaY, bolaRaio, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.fill();
}

function checarColisao() {
    if(bolaY <= 0 + bolaRaio){
        bolaYDirecao *= -1;
    }
    if(bolaY >= heightJogo - bolaRaio){
        bolaYDirecao *= -1;
    }
    if(bolaX <= 0){
        jogador2Pontuacao += 1;
        atualizarPontuacao();
        criarBola();
        return;
    }
    if(bolaX >= widthJogo){
        jogador1Pontuacao += 1;
        atualizarPontuacao();
        criarBola();
        return;
    }
    if(bolaX <= (raquete1.x + raquete1.width + bolaRaio)){
        if(bolaY > raquete1.y && bolaY < raquete1.y + raquete1.height){
            bolaX = (raquete1.x + raquete1.width) + bolaRaio;
            bolaXDirecao *= -1;
            bolaVelocidade += 0.5;
        }
    }
    if(bolaX >= (raquete2.x - bolaRaio)){
        if(bolaY > raquete2.y && bolaY < raquete2.y + raquete2.height){
            bolaX = raquete2.x - bolaRaio;
            bolaXDirecao *= -1;
            bolaVelocidade += 0.5;
        }
    }
}

function mudarDirecao(event) {
    const teclaPress = event.keyCode;

    const raquete1Cima = 87;
    const raquete1Baixo = 83;
    const raquete2Cima = 38;
    const raquete2Baixo = 40;

    switch (teclaPress) {
        case raquete1Cima:
            if (raquete1.y > 0) {
                raquete1.y -= raqueteVelocidade;
            }
            break;

        case raquete1Baixo:
            if (raquete1.y < heightJogo - raquete1.height) {
                raquete1.y += raqueteVelocidade;
            }
            break;

        case raquete2Cima:
            if (raquete2.y > 0) {
                raquete2.y -= raqueteVelocidade;
            }
            break;

        case raquete2Baixo:
            if (raquete2.y < heightJogo - raquete2.height) {
                raquete2.y += raqueteVelocidade;
            }
            break;
    }
}

function atualizarPontuacao() {
    pontuacaoTexto.textContent = `${jogador1Pontuacao} : ${jogador2Pontuacao}`;
}

function resetJogo() {
    jogador1Pontuacao = 0;
    jogador2Pontuacao = 0;
    raquete1 = {
        width: 25,
        height: 100,
        x: 0,
        y: 0
    };
    raquete2 = {
        width: 25,
        height: 100,
        x: widthJogo - 25,
        y: 0
    };
    bolaVelocidade = 1;
    bolaX = widthJogo / 2;
    bolaY = heightJogo / 2;
    bolaXDirecao = 0;
    bolaYDirecao = 0;
    atualizarPontuacao();
    clearInterval(intervaloID);
    jogoInicio();
}