// ===================================================================
// 🎯 PRÁTICA RÁPIDA: setInterval + clearInterval (CONTAGEM REGRESSIVA)
// ===================================================================
// Missão (rode `node index.js` e me chame para corrigir):
//
// 1. Crie `let segundos = 3;`
// 2. Crie `const timerId = setInterval(() => { ... }, 500);`
// 3. A cada ciclo:
//    - Se `segundos > 0`: imprima `Iniciando em ${segundos}...` e diminua `segundos--`
//    - Senão: chame `clearInterval(timerId)` e imprima `🚀 Atendimento iniciado!`
//    (Atenção: se esquecer o `clearInterval`, o Node trava em loop infinito!)

// Digite seu código abaixo:

let segundos = 3;
const timerId = setInterval(() => {
    if (segundos > 0) {
        console.log(`Iniciando em ${segundos}`)
        segundos--;
    }
    else {
        clearInterval(timerId)
        console.log('Atendimento Iniciado')
    }
}, 500);
