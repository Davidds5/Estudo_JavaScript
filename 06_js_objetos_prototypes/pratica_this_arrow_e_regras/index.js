'use strict'
// ===================================================================
// 🎯 EXERCÍCIO RIGOROSO: AS 4 REGRAS DO 'THIS' + ARROW FUNCTION
// ===================================================================
// Missão (execute com `node index.js` e me chame para corrigir linha por linha):
//
// 1. Ative `'use strict';` no topo do arquivo.
//
// 2. [Armadilha da Arrow Function como método]
//    Crie `const barbearia = { nome: 'Wesley Barber', mostrarComArrow: () => { return this?.nome; }, mostrarNormal() { return this.nome; } };`.
//    Imprima os dois retornos no console e escreva em 1 linha de comentário por que `mostrarComArrow()` NÃO retornou 'Wesley Barber'.
//
// 3. [Arrow Function salvando o `this` dentro de setTimeout]
//    No mesmo objeto (ou em um novo `const agenda = { cliente: 'Lucas', confirmarComAtraso() { ... } }`),
//    use `setTimeout(() => { console.log(...) }, 100)` dentro do método `confirmarComAtraso()`.
//    Imprima `Confirmado para ${this.cliente}` provando que a arrow function herdou o `this` de `confirmarComAtraso`.
//
// 4. [Arrow Function ignora .call() / .bind()]
//    Tente forçar `barbearia.mostrarComArrow.call({ nome: 'Salão X' })` e imprima o resultado.
//    Comente em 1 linha o que aconteceu.
//
// 5. [Regra do `new`]
//    Crie uma função construtora `function Servico(nome, preco)` usando `this.nome = nome; this.preco = preco;`.
//    Instancie `const corte = new Servico('Degradê', 45);` e imprima `corte`.

// Digite seu código abaixo:

// const barbeiro = {
//     nome: 'Lucas',

//     mostraComArrow: () => {
//         return this.nome;
//     },

//     mostraNormal() {
//         return this.nome;
//     }
// }

// console.log(barbeiro.mostraComArrow())
// console.log(barbeiro.mostraNormal())

const agenda = {
    cliente: 'Lucas',

    confirmaComAtraso() {
        setTimeout(() => {
            console.log(`Confirmado para ${this.cliente} provando que a arrow function herdou o ${this} de confirmaComAtraso `)
        }, 100)

    }

}

agenda.confirmaComAtraso()
