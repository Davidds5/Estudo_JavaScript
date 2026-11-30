// ===================================================================
// 🎯 PRÁTICA RÁPIDA: EVENT LOOP (CALL STACK vs MICROTASK vs MACROTASK)
// ===================================================================
// Missão (escreva o código, ANOTE em comentário qual ordem você acha que vai imprimir, e só depois rode `node index.js`):
//
// 1. Imprima `1 - Início síncrono`.
// 2. Agende um `setTimeout(..., 0)` imprimindo `2 - Macrotask (setTimeout)`.
// 3. Crie `Promise.resolve().then(...)` imprimindo `3 - Microtask (Promise)`.
// 4. Dentro dessa Promise (ou em outra), agende um segundo `.then()` imprimindo `4 - Microtask encadeada`.
// 5. Imprima no final do código síncrono: `5 - Fim síncrono`.
//
// Antes de rodar `node index.js`, escreva aqui em comentário a ordem numérica que vai aparecer no terminal:
// Minha previsão: 

// Digite seu código abaixo:

const produto = {
    nome: 'Irineu',
    valor: 20.00,

    mostraResumo: () => {
        console.log(`Nome do produto: ${this.nome} | Valor do Produto ${this.valor}`)

    }

}

produto.mostraResumo()