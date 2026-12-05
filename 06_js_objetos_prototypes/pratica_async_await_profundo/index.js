// ===================================================================
// 🎯 EXERCÍCIO RIGOROSO: ASYNC / AWAIT PROFUNDO (SEQUENCIAL vs PARALELO)
// ===================================================================
// Execute com: node index.js
//
// Cenário (BarberPro / SaaS Salão):
// Você tem 3 funções assíncronas simulando consultas ao banco (cada uma leva 300ms):
//   - `buscarServicos()`    -> resolve(['Corte', 'Barba', 'Sobrancelha'])
//   - `buscarBarbeiros()`   -> resolve(['Wesley', 'Lucas'])
//   - `buscarCaixa(dia)`    -> se dia === 'fechado', reject(new Error('Caixa fechado!')), senão resolve(450)
//
// Missão:
// 1. Implemente as 3 funções acima retornando `new Promise` com `setTimeout(..., 300)`.
//
// 2. [Retorno implícito de `async`]
//    Crie `async function pegarTaxa()` que apenas faz `return 0.05;` (sem `new Promise`).
//    Ao chamar `pegarTaxa()`, prove com `.then(taxa => ...)` (ou `await`) que toda função `async`
//    sempre retorna uma Promise!
//
// 3. [Armadilha de Performance: Sequencial vs Paralelo (`Promise.all`)]
//    Crie `async function carregarDashboardRapido(dia)`:
//    - Use `console.time('dashboard')` no início e `console.timeEnd('dashboard')` no `finally`.
//    - Dentro do `try`, dispare `buscarServicos()`, `buscarBarbeiros()` e `buscarCaixa(dia)`
//      AO MESMO TEMPO usando `Promise.all([...])` + desestruturação:
//      `const [servicos, barbeiros, caixa] = await Promise.all([...])`
//    - Imprima o resumo (total deve levar ~300ms, NÃO ~900ms!).
//    - Trate falhas no `catch (err)` imprimindo o `err.message`.
//
// 4. [Armadilha do `forEach` vs `for...of` com `await`]
//    Crie `async function processarFila(dias)` recebendo `['aberto', 'fechado', 'aberto']`:
//    - Percorra usando `for (const dia of dias)` com `try/catch` individual por item
//      chamando `await buscarCaixa(dia)` e imprimindo o resultado (ou erro) na ordem certa.
//    - Ao terminar o loop, imprima `'Fila finalizada!'`.

// Digite seu código abaixo:
