const servicoPai = {
    desconto(porcetagem) {
        return this.preco - (this.preco * (porcetagem / 100))
    }
};

const corte = {
    nome: 'degrade',
    preco: 50
}

Object.setPrototypeOf(corte, servicoPai)

console.log(corte.nome)
console.log('Preco com 10% OFF: ', corte.desconto(10));

const barba = Object.create(servicoPai);
barba.nome = 'Barba terapia';
barba.preco = 30;
console.log('Barba nome: ', barba.nome)