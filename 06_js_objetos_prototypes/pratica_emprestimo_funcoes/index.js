'use strict'
// ===================================================================
// 🎯 EXERCÍCIO RIGOROSO: EMPRÉSTIMO DE FUNÇÕES (.call, .apply, .bind)
// ===================================================================
// Missão (rode `node index.js` e me chame para corrigir linha por linha):
//
// 1. Ative `'use strict';` na 1ª linha.
//
// 2. Crie o objeto dono do método:
//    const caixaPrincipal = {
//        unidade: 'Matriz',
//        total: 0,
//        registrarVenda(cliente, valor) {
//            // some `valor` em `this.total`
//            // imprima: `[${this.unidade}] Venda para ${cliente}: R$ ${valor} | Total: R$ ${this.total}`
//        }
//    };
//
// 3. Crie duas filiais SEM o método `registrarVenda` dentro delas:
//    - `filialCentro` com `unidade: 'Centro'` e `total: 0`
//    - `filialShopping` com `unidade: 'Shopping'` e `total: 0`
//
// 4. [Usando .call()]
//    Empreste `caixaPrincipal.registrarVenda` para `filialCentro` usando `.call(...)`
//    com 2 vendas (ex: 'João', 50 e 'Lucas', 80). Imprima `filialCentro.total`.
//
// 5. [Usando .apply()]
//    Crie `const dadosVenda = ['Marcos', 120];` e empreste `registrarVenda`
//    para `filialShopping` usando `.apply(...)`. Imprima `filialShopping.total`.
//
// 6. [Usando .bind()]
//    Crie `const venderNoCentro = ...` amarrando `registrarVenda` na `filialCentro` com `.bind(...)`.
//    Chame `venderNoCentro('Pedro', 70)` e imprima `filialCentro.total` (tem que somar nos 130 anteriores = 200!).
//
// 7. [Prova da Arrow Function]
//    Adicione no `caixaPrincipal` uma arrow: `testeArrow: () => this?.unidade`.
//    Tente `caixaPrincipal.testeArrow.call(filialCentro)` e imprima o resultado com um comentário de 1 linha explicando por que deu `undefined`.

// Digite seu código abaixo:

const caixaPrincipal = {
    unidade: 'Matriz',
    total: 0,
    registraVendas(cliente, valor) {
        this.total += valor;
        console.log(`[${this.unidade}] Venda para ${cliente}: R$ ${valor} | Total: R$ ${this.total}`)

    }

}

const filialCentro = {
    unidade: 'Centro',
    total: 0
}
const filialShopping = {
    unidade: 'Shopping',
    total: 0
}

caixaPrincipal.registraVendas.call(filialCentro, 'Lucas', 20)



const dadosVendas = ['Marcos', 120]
caixaPrincipal.registraVendas.apply(filialShopping, dadosVendas)

const vendasNoCentro = caixaPrincipal.registraVendas.bind(filialCentro)

vendasNoCentro('Paulo', 80)