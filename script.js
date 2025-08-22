class Estacionamento {
    constructor() {
        this.tabela = {
            30: 1.00,
            60: 1.75,
            120: 3.00
        };
    }

    calcularValor(tempo) {
        if (this.tabela[tempo]) {
            return this.tabela[tempo];
        }
        return -1; // tempo inválido
    }

    calcularTroco(valorPago, valorCobrado) {
        if (valorPago < valorCobrado) {
            return -1; // insuficiente
        }
        return valorPago - valorCobrado;
    }
}

const estacionamento = new Estacionamento();

function calcular() {
    const tempo = parseInt(document.getElementById("tempo").value);
    const valorPago = parseFloat(document.getElementById("valorPago").value);

    if (isNaN(tempo) || isNaN(valorPago)) {
        document.getElementById("resultado").innerHTML = "⚠️ Preencha todos os campos!";
        return;
    }

    const valorCobrado = estacionamento.calcularValor(tempo);

    if (valorCobrado === -1) {
        document.getElementById("resultado").innerHTML = 
            "⛔ Tempo inválido! Escolha apenas 30, 60 ou 120 minutos.";
        return;
    }

    const troco = estacionamento.calcularTroco(valorPago, valorCobrado);

    let mensagem = `Tempo escolhido: ${tempo} minutos<br>Valor a pagar: R$ ${valorCobrado.toFixed(2)}<br>`;

    if (troco === -1) {
        mensagem += "⚠️ Valor insuficiente!";
    } else if (troco > 0) {
        mensagem += `Troco: R$ ${troco.toFixed(2)}`;
    } else {
        mensagem += "Pagamento realizado sem troco ✅";
    }

    document.getElementById("resultado").innerHTML = mensagem;
}



