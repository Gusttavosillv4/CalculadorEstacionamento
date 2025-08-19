class Estacionamento {
    constructor(valor) {
        this.valor = parseFloat(valor);
        this.tabelaPrecos = {
            1.00: 30,   // R$1,00 = 30 minutos
            2.00: 60,   // R$2,00 = 1 hora
            3.00: 90,   // R$3,00 = 1h30
            5.00: 120   // R$5,00 = 2 horas
        };
    }

    calcularTempo() {
        if (this.valor < 1.0) {
            return { mensagem: "Valor insuficiente!", tempo: 0, troco: 0 };
        }

        let tempo = 0;
        let troco = 0;

        // Procura o maior valor compatível na tabela
        const valoresPossiveis = Object.keys(this.tabelaPrecos).map(Number).sort((a, b) => b - a);

        for (let preco of valoresPossiveis) {
            if (this.valor >= preco) {
                tempo = this.tabelaPrecos[preco];
                troco = this.valor - preco;
                break;
            }
        }

        return { mensagem: "Tempo calculado com sucesso!", tempo, troco };
    }
}

// Conexão com interface
document.getElementById("calcular").addEventListener("click", () => {
    const valorInput = document.getElementById("valor").value;
    const estacionamento = new Estacionamento(valorInput);

    const resultado = estacionamento.calcularTempo();

    let mensagemFinal = "";

    if (resultado.tempo === 0) {
        mensagemFinal = `<span style="color:red">${resultado.mensagem}</span>`;
    } else {
        mensagemFinal = `
            ${resultado.mensagem}<br>
            Tempo: <strong>${resultado.tempo} minutos</strong><br>
            Troco: <strong>R$${resultado.troco.toFixed(2)}</strong>
        `;
    }

    document.getElementById("resultado").innerHTML = mensagemFinal;
});
