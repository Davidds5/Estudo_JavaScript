function criaBarbeiro(nome, comissaoPercentual) {
    return {
        nome,
        comissaoPercentual,
        totalArrecadado: 0,

        adicionarServico(valor) {
            this.totalArrecadado += valor;
        },
        calculaComissao() {
            return (this.totalArrecadado * this.comissaoPercentual) / 100;

        }
    }
}

const david = criaBarbeiro('David', 50);

david.adicionarServico(30);
david.adicionarServico(40);

console.log(`Barbeiro: ${david.nome}`)
console.log(`Total arrecadado na cadeira: R${david.totalArrecadado}`);
console.log(`Comissao do David: R$ ${david.calculaComissao()}`)