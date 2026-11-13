const corteDegrade = {
    nome: 'Degrade',
    preco: 50,
    duracaoMinutos: 45
}
const comandaCliente = {
    ...corteDegrade,
    preco: corteDegrade.preco - 10,
    cupom: 'CLovin10',
}

Object.freeze(comandaCliente);

comandaCliente.preco = 0;

console.log('Original permanece: ', corteDegrade.preco)
console.log('Comanda Finalizadfa: ', comandaCliente)