const lampada = document.getElementById("lampada")

const input = document.getElementById("input")

document.documentElement.style.setProperty('--luz-amarela', 'none');

input.style.display = "none";

var lampadaFuncionando = 1

var lampadaLigada = 0

function ligar() {
    if (lampadaFuncionando) {
    lampada.src = "./style/ligada.png"
    document.documentElement.style.setProperty('--luz-amarela', 'inset 0px 0px 100px 50px yellow');
    lampadaLigada = 1
    }
}

function desligar() {
    if (lampadaFuncionando) {
    lampada.src = "./style/desligada.png"
    document.documentElement.style.setProperty('--luz-amarela', 'none');
    lampadaLigada = 0
    }
}

function lampadaquebrada() {
    lampada.src = "./style/quebrada.png"
    lampadaFuncionando = 0
    input.style.display = "flex";
    document.documentElement.style.setProperty('--luz-amarela', 'none');
}

function testar() {
    if (input.value == "desculpa") {
        input.style.display = "none";
        lampadaFuncionando = 1
        desligar();
        input.value = ""
    } else {
        alert("Tente pedir exatamente: desculpa")
    }
}

input.addEventListener('keypress', function(event){
    if(event.key === 'Enter'){
        testar();
    }
});
lampada.addEventListener('mouseover', function(event){
    if (lampadaFuncionando) {
    lampada.src = "./style/ligada.png"
    document.documentElement.style.setProperty('--luz-amarela', 'inset 0px 0px 100px 50px yellow');
    } else {
        document.documentElement.style.setProperty('--luz-amarela', 'none');
    }
});
lampada.addEventListener('mouseleave', function(event){
    if (!lampadaLigada) {
        if (lampadaFuncionando) {
    lampada.src = "./style/desligada.png"
    document.documentElement.style.setProperty('--luz-amarela', 'none');
    } else {
        document.documentElement.style.setProperty('--luz-amarela', 'none');
    }
    }
});
lampada.addEventListener('dblclick', lampadaquebrada );
