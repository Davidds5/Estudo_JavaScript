function ProdutoBarbearia(nome, preco) {
    this.nome = nome;
    this.preco = preco;
}

ProdutoBarbearia.prototype.desconto = function (percentual) {
    this.preco = this.preco = (this.preco * (percentual / 100))
}

ProdutoBarbearia.prototype.aumento = function (reais) {
    this.preco += reais;
};
const pomadaMatte = Object.create(ProdutoBarbearia.prototype, {
    // ID fixo (não pode ser alterado nem apagado)
    id: {
        value: 'PROD-001',
        writable: false,     // Não pode alterar o valor
        enumerable: true,    // Aparece no console e loops
        configurable: false, // Não pode deletar
    },
    nome: {
        value: 'Pomada Efeito Matte',
        writable: true,
        enumerable: true,
    },
    // Preço protegido com Getter e Setter
    preco: {
        enumerable: true,
        configurable: true,
        get: function () {
            return this._preco;
        },
        set: function (valor) {
            if (typeof valor !== 'number' || valor <= 0) {
                console.log('❌ Erro: Preço inválido!');
                return;
            }
            this._preco = valor;
        },
    },
});

pomadaMatte.preco = 50;
console.log(`Produto: ${pomadaMatte.nome} (ID: ${pomadaMatte.id})`)