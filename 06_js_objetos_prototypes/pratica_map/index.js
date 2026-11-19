// ===================================================================
// 🎯 DESAFIO DE FIXAÇÃO: MAP (COLEÇÃO COM CHAVE)
// ===================================================================

// 1. Crie um new Map() chamado 'precos':
const precos = new Map();

// 2. Adicione os 3 serviços usando .set(chave, valor):
//    - 'Corte' -> 35
//    - 'Barba' -> 25
//    - 'Sobrancelha' -> 15
precos.set(35, 'Corte');
precos.set(45, 'Barba');
precos.set(15, 'Sombrancelha')


// 3. Verifique com .has() se 'Barba' existe e mostre no console.log():
console.log(precos.has(45))

// 4. Imprima a quantidade total de itens usando .size:

console.log(precos.size)
// 5. Percorra o Map com for (const [servico, preco] of precos)
//    mostrando: `Serviço: ${servico} - R$ ${preco}`:
for (const [preco, servico] of precos) {
    console.log(`Precos ${preco} | Servicos ${servico}`)
}