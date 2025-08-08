class Estacionamento {
    constructor(valorPago) {
        this.valorPago = valorPago;
        this.tabelaPrecos = [
            { preco: 1.00, tempo: 30 },
            { preco: 1.75, tempo: 60 },
            { preco: 3.00, tempo: 120 }
        ];
    }

    calcularTempoETroco() {
        if (this.valorPago < 1) {
            return { mensagem: "Valor insuficiente. Mínimo R$ 1,00." };
        }

        let tempo = 0;
        let precoBase = 0;

        for (let item of this.tabelaPrecos) {
            if (this.valorPago >= item.preco) {
                tempo = item.tempo;
                precoBase = item.preco;
            }
        }

        let troco = (this.valorPago - precoBase).toFixed(2);
        return {
            mensagem: `Tempo: ${tempo} minutos<br>Troco: R$ ${troco}`
        };
    }
}

document.getElementById("calcular").addEventListener("click", () => {
    let valor = parseFloat(document.getElementById("valor").value);
    let estacionamento = new Estacionamento(valor);
    let resultado = estacionamento.calcularTempoETroco();

    document.getElementById("resultado").innerHTML = resultado.mensagem;
});
