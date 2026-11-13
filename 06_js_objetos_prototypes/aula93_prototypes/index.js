function ClienteBarbeiroPro(nome, sobrenome, visitas) {
    this.nome = nome;
    this.sobrenome = sobrenome;
    this.visitas = visitas;
}

ClienteBarbeiroPro.prototype.nomeCompleto = function () {
    return `${this.nome} ${this.sobrenome}`
};

ClienteBarbeiroPro.prototype.temDescontoVip = function () {
    return this.visitas >= 5;
}

const cliente1 = new ClienteBarbeiroPro('David', 'Silva', 8);
const cliente2 = new ClienteBarbeiroPro('Wesley', 'Barbeiro', 2);

console.log(cliente1.nomeCompleto());
console.log('Cliente 1 e VIP?', cliente1.temDescontoVip());

console.log(cliente2.nomeCompleto());
console.log('Cliente 2 e VIP?', cliente2.temDescontoVip());

console.log(cliente1.nomeCompleto === cliente2.nomeCompleto)