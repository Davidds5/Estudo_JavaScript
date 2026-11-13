function ServicoBarbearia(nome, preco, desconto) {
    this.nome = nome;
    this.preco = preco;
    this.desconto = desconto;

    Object.defineProperty(this, 'precoFinal', {
        enumerable: true,
        get: function () {
            const valorFinal = this.preco - (this.preco * (this.desconto / 100))
            return `R$ ${valorFinal.toFixed(2)}`
        }
    })
}

const corte = new ServicoBarbearia('Degrade', 40, 10)
console.log(corte.precoFinal);
