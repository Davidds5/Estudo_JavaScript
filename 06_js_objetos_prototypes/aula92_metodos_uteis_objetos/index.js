const servico = { nome: 'Degrade', preco: 40 };

const servicoComBarba = { ...servico, preco: 65, barba: true };


Object.freeze(servicoComBarba)
servicoComBarba.preco = 10;

console.log(servicoComBarba.preco)

for (const [chave, valor] of Object.entries(servicoComBarba)) {
    console.log(`${chave}: ${valor}`);
}
