// ===================================================================
// 🎯 EXERCÍCIO RIGOROSO: JAVASCRIPT ASSÍNCRONO DO ZERO
// ===================================================================
// Missão (execute com `node index.js` e me chame para corrigir linha por linha):
//
// 1. [Event Loop na prática]
//    Escreva exatamente nesta ordem no topo do código:
//    - console.log('1 - Síncrono início')
//    - setTimeout(() => console.log('2 - Macrotask (setTimeout)'), 0)
//    - Promise.resolve().then(() => console.log('3 - Microtask (Promise)'))
//    - console.log('4 - Síncrono fim')
//    Anote sua previsão antes de rodar: // Previsão: 
//
// 2. [Criando uma Promise na mão]
//    Crie `function buscarServico(id)` que retorna `new Promise((resolve, reject) => { ... })`.
//    Simule demora com `setTimeout(..., 400)`:
//    - Se `id > 0`: chame `resolve({ id, nome: 'Degradê', preco: 45 })`
//    - Senão: chame `reject(new Error('ID de serviço inválido'))`
//
// 3. [Consumindo com async/await + try/catch]
//    Crie `async function testarBusca()` com `try / catch`:
//    - Chame `const s1 = await buscarServico(1);` e imprima `s1`.
//    - Depois chame `await buscarServico(-1);` para cair no `catch (err)` e imprimir `err.message`.
//
// 4. [Paralelismo com Promise.all]
//    Crie `function buscarBarbeiro()` que retorna uma Promise resolvendo `'Wesley'` após 300ms.
//    Crie `async function carregarPainel()` que executa `buscarServico(1)` e `buscarBarbeiro()`
//    AO MESMO TEMPO usando `const [servico, barbeiro] = await Promise.all([...])` e imprime os dois.
//
// 5. Chame `testarBusca()` e `carregarPainel()` no final.

// Digite seu código abaixo:


// console.log('1 - Sicrono inicio')
// setTimeout(() => {
//     console.log('2 - Macrotask(setTimeout)')
// }, 0)

// Promise.resolve().then(() => {
//     console.log('3 - Microtasks (Promise)')
// })
// console.log('4 - Sicrono Fim')


function buscarServico(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            id > 0 ? resolve({ id, nome: 'Degrade', preco: 45 }) : reject(new Error('ID de servico invalido'))

        }, 400)
    })
}

async function testaBusca() {
    try {
        const servico1 = await buscarServico(1);
        console.log(servico1)
        const servico2 = await buscarServico(-1)
        console.log(servico2)
    } catch (erro) {
        console.log(erro.message);


    }

}

testaBusca()

console.log('1 - Sicrono inicio')
setTimeout(() => {
    console.log('2 - Macrotask(setTimeOut)')
}, 0)

Promise.resolve().then(() => {
    console.log('3 - Microtask (promise)')
})

console.log('4 - final')