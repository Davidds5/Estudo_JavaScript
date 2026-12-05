// ===================================================================
// 🎯 PRÁTICA: CALLBACKS (JEITO ANTIGO vs JEITO MODERNO + ONDE USAR)
// ===================================================================
// Missão (execute com `node index.js` e me chame para corrigir linha por linha):
//
// 1. [Sentir o Callback Hell — Jeito antigo]
//    Crie 3 funções usando `setTimeout(..., 200)` e recebendo `callback`:
//    - `buscarClienteCB(id, callback)` -> depois de 200ms chama `callback({ id, nome: 'Lucas' })`
//    - `buscarServicoCB(cliente, callback)` -> depois de 200ms chama `callback({ cliente: cliente.nome, preco: 45 })`
//    - `confirmarCB(dados, callback)` -> depois de 200ms chama `callback(`Confirmado: ${dados.cliente} - R$ ${dados.preco}`)`
//    Agora chame as 3 em sequência (uma dentro do callback da outra — a escadinha!) e imprima a mensagem.
//
// 2. [Refatorar pro Jeito Certo — Promises + async/await]
//    Crie versões modernas SEM parâmetro `callback` (retornando `new Promise`):
//    - `buscarCliente(id)`
//    - `buscarServico(cliente)`
//    - `confirmar(dados)`
//    Depois crie `async function fluxoModerno()` chamando as 3 em 3 linhas retas com `await` e imprimindo a mensagem.
//
// 3. [Onde Callback faz sentido de verdade hoje]
//    Crie `function aplicarRegra(valores, regraCallback)` que percorre o array `valores`
//    e devolve um novo array aplicando `regraCallback(valor)` em cada item.
//    Teste passando um array `[50, 80, 100]` e uma arrow function que dá 10% de desconto (`v => v * 0.9`).

// Digite seu código abaixo:
function buscarClienteCB(id, callback) {
    setTimeout(() => callback({ id, nome: 'Lucas' }), 200)

}

function buscarServicoCB(cliente, callback) {
    setTimeout(() => callback({ cliente: cliente.nome, preco: 45 }), 200)
}

function confirmarCB(dados, callback) {
    setTimeout(() => callback(`Confirmado: ${dados.cliente} -R$ ${dados.preco}`), 200)
}

buscarClienteCB(1, (cliente) => {
    buscarServicoCB(cliente, (dados) => {
        confirmarCB(dados, (mensagem) => {
            console.log('(1) callback: ', mensagem)
        })
    })
})


function buscarCliente(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id, nome: 'Lucas' })
        }, 200)
    })
}

