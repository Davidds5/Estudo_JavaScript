function Produto(nome, preco, estoque) {
    this.nome = nome;
    this.preco = preco;

    Object.defineProperty(this, 'estoque', {
        enumerable: true, // aparece no console de loops
        value: estoque, // recebe o valor do parametro
        writable: false, // trava impede alterar o valor
        configurable: false // trava impede apagar com delete
    })
}

const controlePc = new Produto('8bit ultimate', 350, 20)
console.log(controlePc)
controlePc.estoque = 30;
console.log(controlePc.estoque)
delete controlePc.estoque;

console.log('Depois do delete: ', controlePc.estoque);
