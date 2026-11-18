// ==========================================================
// 🎯 AULA 95: HERANÇA COM PROTOTYPES (BARBERPRO)
// ==========================================================

// 1. PAI: Construtor Produto(nome, preco) + métodos de aumento e desconto no Prototype
function Produto(nome, preco) {
    this.nome = nome;
    this.preco = preco;
}
Produto.prototype.aumento = function (quantia) {
    this.preco += quantia;
};
Produto.prototype.desconto = function (quantia) {
    this.preco -= quantia;
};

// 2. FILHO: Pomada(nome, preco, fixacao)
// TODO:
// - Chamar Produto.call(this, nome, preco) dentro de Pomada
// - Ligar os Prototypes: Pomada.prototype = Object.create(Produto.prototype)
// - Corrigir construtor: Pomada.prototype.constructor = Pomada
// - Adicionar atributo extra 'fixacao'
function Pomada(nome, preco, fixacao) {
    Produto.call(this, nome, preco)
    this.fixacao = fixacao;
}

Pomada.prototype = Object.create(Produto.prototype)
Pomada.prototype.constructor = Pomada;
// 3. TESTE:
// Crie uma nova pomada com 'new Pomada(...)', dê desconto e mostre no console!

const pomada = new Pomada('Dipirona', 20, 'nao sei')
console.log(pomada)
pomada.desconto(4)
console.log(pomada)