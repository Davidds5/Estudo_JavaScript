'use strict'
// ===================================================================
// 🎯 EXERCÍCIO RIGOROSO: STRICT MODE ('use strict')
// ===================================================================
// Missão (execute com `node index.js` e depois me chame para corrigir linha por linha):
//
// 1. Ative o Strict Mode na linha 1 executável do arquivo ('use strict';).
//
// 2. [ReferenceError — Variável não declarada]
//    Crie uma função `definirBarbeiro()` que tente atribuir `barbeiroPadrao = 'Wesley'` (sem let/const/var).
//    Chame `definirBarbeiro()` dentro de um `try / catch`, imprimindo `err.name` e `err.message`.
//    Depois crie `definirBarbeiroSeguro()` declarando corretamente com `const` e imprimindo o valor.
//
// 3. [this = undefined — Blindagem de contexto]
//    Crie `const salao = { nome: 'SaaS Salão', getNome() { return this.nome; } };`.
//    Extraia `const pegarSolto = salao.getNome;`.
//    Chame `pegarSolto()` dentro de `try / catch` e observe o TypeError (no sloppy mode retornaria undefined silencioso ou leria global).
//    Na sequência, conserte usando `.bind(salao)` e imprima o nome do salão.
//
// 4. [TypeError — Imutabilidade real com Object.freeze]
//    Crie `const plano = { nome: 'Pro', preco: 99 };` e congele com `Object.freeze(plano)`.
//    Tente alterar `plano.preco = 0` dentro de `try / catch`, imprimindo `err.name` e `err.message`.
//
// 5. [SyntaxError — Parâmetros duplicados]
//    Escreva (e teste antes de comentar) `function calcularTotal(valor, valor) { return valor * 2; }`.
//    Depois de ver o SyntaxError no terminal, deixe a função comentada e escreva em 1 linha de comentário o porquê de ela falhar antes mesmo do try/catch rodar.

// Digite seu código abaixo:

function definirBarbeiro() {
    barbeiroPadrao = 'Lucas';
    console.log(barbeiroPadrao)
}

try {
    definirBarbeiro()
} catch (erro) {
    console.log('Erro por nome: ', erro.name)
    console.log('Erro mensagem: ', erro.message)
}

function barbeiroSeguro() {
    let barbeiroPadrao = 'Irineu';
    console.log(barbeiroPadrao)
}
barbeiroSeguro()