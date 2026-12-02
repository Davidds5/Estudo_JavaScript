// ===================================================================
// 🎯 EXERCÍCIO RIGOROSO: EVENT LOOP (DESAFIO NÍVEL ENTREVISTA)
// ===================================================================
// Missão:
// 1. Escreva exatamente o cenário abaixo na ordem listada (sem rodar ainda!):
//    - A: `console.log('A - Início')`
//    - B: `setTimeout(() => { console.log('B - Timeout 1'); Promise.resolve().then(() => console.log('C - Microtask dentro do Timeout')); }, 0)`
//    - D: `new Promise((resolve) => { console.log('D - Executor da Promise'); resolve(); }).then(() => { console.log('E - Then 1'); }).then(() => { console.log('F - Then 2'); })`
//    - G/H: `async function fluxo() { console.log('G - Async antes do await'); await Promise.resolve(); console.log('H - Async depois do await'); }` e chame `fluxo()`
//    - I: `setTimeout(() => console.log('I - Timeout 2'), 0)`
//    - J: `console.log('J - Fim síncrono')`
//
// 2. ANTES de executar `node index.js`, preencha sua previsão completa aqui:
// Previsão da ordem (letras A até J): 
//
// 3. Agora rode `node index.js` e preencha abaixo:
// Saiu igual à previsão? (Sim/Não - se errou alguma letra, explique em 1 linha o porquê): 

// Digite seu código abaixo:

console.log('A - Início');

setTimeout(() => {
    console.log('B - Timeout 1');
    Promise.resolve().then(() => console.log('C - Microtask dentro do Timeout'));
}, 0);

new Promise((resolve) => {
    console.log('D - Executor da Promise');
    resolve();
})
    .then(() => {
        console.log('E - Then 1');
    })
    .then(() => {
        console.log('F - Then 2');
    });

async function fluxo() {
    console.log('G - Async antes do await');
    await Promise.resolve();
    console.log('H - Async depois do await');
}

fluxo();

setTimeout(() => console.log('I - Timeout 2'), 0);

console.log('J - Fim síncrono');

console.log('1 - Inicio');
setTimeout(() => {
    console.log('2 - TimeOut 1')
    Promise.resolve().then(() => {
        console.log('3 -Microtask dentro do TimeOut')
    })
}, 0)