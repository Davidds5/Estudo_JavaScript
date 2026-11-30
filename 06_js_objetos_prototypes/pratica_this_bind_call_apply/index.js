const servicoBarbeiro = {
    aplicarDesconto(percentual, cupom) {
        const final = this.preco - (this.preco * percentual / 100)
        console.log(`${this.nome}(${cupom}): R$ ${final}`)
    }
}
const corte = { nome: 'Corte ', preco: 40 }
const barba = { nome: 'Barba', preco: 20 }
servicoBarbeiro.aplicarDesconto.call(corte, 10, 'VIP10')

servicoBarbeiro.aplicarDesconto.apply(barba, [20, 'VIP!100'])

const descontoNoCorte = servicoBarbeiro.aplicarDesconto.bind(corte)
descontoNoCorte(20, 'fidelidade')