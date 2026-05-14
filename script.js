let dificuldade = "";
let num1 = "";
let num2 = "";
let operacao = "";
let correta = 0;
let erro1 = 0;
let erro2 = 0;
let erro3 = 0;
let c = 0;
let respostas = [];
let e = 0;
let bomba = document.getElementById("operacao");
let vermelho;


document.getElementById("jogo").style.display = "none";
document.getElementById("menu").style.display = "block";
document.getElementById("telapontos").style.display = "none";

function clicou(botao){
    dificuldade = botao.textContent;

    let botoes = document.querySelectorAll(".bt");

    botoes.forEach(function(botaoat){
        botaoat.style.backgroundColor = "";
        botaoat.style.color = "";
    });

    botao.style.backgroundColor = "rgb(19, 182, 194)";
    botao.style.color = "white";
}
function verificar(clicado){
   let geral = document.querySelectorAll(".bts2");
   let g;

    let v = clicado.textContent;
if (Number(v) === correta){
    clicado.style.backgroundColor = "rgb(59, 234, 53)";
    bomba.style.backgroundColor = "rgb(59, 234, 53)";
    
    document.getElementById("feed").textContent = "resposta certa!";
    c = (c + 10);
    document.getElementById("pontos").textContent = "pontos : " + c;
     
    setTimeout(function(){

            limparBotoes();

            jogo();

        },500);

}
else{
    clicado.style.backgroundColor = "rgb(255, 27, 27)";
    bomba.style.backgroundColor = "rgb(255, 27, 27)";
    document.getElementById("feed").textContent = "resposta errada!";
    document.getElementById("pontos").textContent = "ㅤㅤ";
    e = e + 1;
    for (g=0; g<4; g++) {
            if (Number(geral[g].textContent) === correta){
                geral[g].style.backgroundColor = "rgb(59, 234, 53)";
            }       
        }
    }
}
 

function verificarDificuldade(){
    vermelho = document.getElementById("alerta");

    if (dificuldade === ""){
        vermelho.textContent = "Escolha uma dificuldade!";
        vermelho.style.color = "white";
        vermelho.style.backgroundColor = "red";
        return false;
    }

    return true;
}
function limparBotoes(){

    let geral = document.querySelectorAll(".bts2");

    geral.forEach(function(botao){
        botao.style.backgroundColor = "";
        botao.style.color = "";
    });

    document.getElementById("feed").textContent = "";
    bomba.style.backgroundColor = "rgb(188, 245, 250)";
    vermelho.style.backgroundColor ="white"
}

function comecar(){
    if (verificarDificuldade() === false){
        return;
    }
    c = 0;
    e = 0;
    document.getElementById("pontos").textContent ="Pontos : " + c;
    document.getElementById("feed").textContent = "";
    document.getElementById("menu").style.display = "none";
    document.getElementById("jogo").style.display = "block";
    jogo();
}
function inicio(){
    document.getElementById("menu").style.display = "block";
    document.getElementById("telapontos").style.display = "none";
    limparBotoes();
}
function placar(){
    document.getElementById("telapontos").style.display = "block";
    document.getElementById("jogo").style.display = "none";
    limparBotoes();
    document.getElementById("valor").textContent = c;
}

function num_facil(){
    let i = Math.random();

    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;

    if (i < 0.5){
        operacao = "+";
    }
    else{
        operacao = "-";
    }
}

function num_medio(){
    let i = Math.random();

    num1 = Math.floor(Math.random() * 100) + 1;
    num2 = Math.floor(Math.random() * 100) + 1;

    if (i < 0.5){
        operacao = "+";
    }
    else{
        operacao = "-";
    }
}

function num_dificil(){
    let i = Math.floor(Math.random() * 3);

    if (i === 0){
        operacao = "+";
    }
    else if (i === 1){
        operacao = "-";
    }
    else{
        operacao = "X";
    }

    if (operacao === "+" || operacao === "-"){
        num1 = Math.floor(Math.random() * 100) + 1;
        num2 = Math.floor(Math.random() * 100) + 1;
    }
    else{
        num1 = Math.floor(Math.random() * 10) + 1;
        num2 = Math.floor(Math.random() * 100) + 1;
    }
}


function jogo(){
        if (dificuldade === "Fácil"){
            num_facil();
        }
        else if (dificuldade === "Médio"){
            num_medio();
        }
        else{
            num_dificil();
        }
        
        if (operacao === "+"){
            correta = (num1 + num2);
        }
        else if (operacao === "-"){
            correta = (num1 - num2);
        }
        else {
            correta = num1 * num2;
        }
        erro1 = correta + Math.floor(Math.random() * 5) + 1;
        while  (erro1 === correta){
            erro1 = correta + Math.floor(Math.random() * 5) + 1;
        } 
        erro2 = correta - (Math.floor(Math.random() * 5) + 1);
        while  (erro2 === correta){
            erro2 = correta + Math.floor(Math.random() * 5) + 1;
        }
        erro3 = correta + Math.floor(Math.random() * 10) + 1;
        while  (erro3 === correta){
            erro3 = correta + Math.floor(Math.random() * 5) + 1;
        }
        respostas = [correta, erro1, erro2, erro3]
        respostas.sort(()=> Math.random() - 0.5);

        document.getElementById("difi").textContent = "dificuldade : " + dificuldade;
        document.getElementById("operacao").textContent = num1 + " " + operacao + " " + num2 + " = ?";
        document.getElementById("op1").textContent = respostas[0];
        document.getElementById("op2").textContent = respostas[1];
        document.getElementById("op3").textContent = respostas[2];
        document.getElementById("op4").textContent = respostas[3];  
    
}
