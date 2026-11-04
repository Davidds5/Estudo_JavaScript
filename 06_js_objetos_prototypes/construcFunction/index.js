function Barbeiro(nome, comissaoPercentual) {
    this.nome = nome;
    this.comissaoPercentual = comissaoPercentual;
    this.totalArrercadado = 0;

    this.adicionaServico = function (valor) {
        return this.totalArrercadado += valor;
    }

    this.calculaComissao = function () {
        return (this.totalArrercadado * this.comissaoPercentual) / 100;
    }

}

const wesley = new Barbeiro('Wesley', 40);

wesley.adicionaServico(30)
wesley.adicionaServico(35);

console.log(`Barbeiro: ${wesley.nome}`);
console.log(`Total arrecadado na cadeira: R$ ${wesley.totalArrercadado}`);
console.log(`Comissão do Wesley: R$ ${wesley.calculaComissao()}`);