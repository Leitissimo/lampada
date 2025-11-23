const lampada = document.getElementById("lampada")

const input = document.getElementById("input")

input.style.display = "none";

var lampadaFuncionando = 1

function ligar() {
    if (lampadaFuncionando) {
    lampada.src = "./style/ligada.jpg"
    }
}

function desligar() {
    if (lampadaFuncionando) {
    lampada.src = "./style/desligada.jpg"
    }
}

function lampadaquebrada() {
    lampada.src = "./style/quebrada.jpg"
    lampadaFuncionando = 0
    input.style.display = "flex";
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
lampada.addEventListener('mouseover', ligar );
lampada.addEventListener('mouseleave', desligar );
lampada.addEventListener('dblclick', lampadaquebrada );
