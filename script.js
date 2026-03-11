const display = document.getElementById("display");

function adicionar(valor) {
    display.value += valor;
}

function limpar() {
    display.value = "";
}

function calcular() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Erro";
    }
}

document.addEventListener("keydown", function(event) {
    const teclasValidas = "0123456789+-*/";
    
    if(teclasValidas.includes(event.key)) {
        adicionar(event.key);
    } else if(event.key === "Enter") {
        calcular();
    } else if(event.key === "Backspace") {
        display.value = display.value.slice(0, -1);
    } else if(event.key.toLowerCase() === "c") {
        limpar();
    }
});