// ===================================================================
// 🎯 PRÁTICA: CLASSES EM JAVASCRIPT (constructor, #privado, get, extends)
// ===================================================================
// Execute com: node index.js
//
// 1. [Atividade 1 — Clovin Finanças: ContaBancaria com #saldo privado]
//    Crie `class ContaBancaria`:
//    - Atributo privado `#saldo = 0`.
//    - `constructor(titular, saldoInicial = 0)` que define `this.titular` e `this.#saldo`.
//    - Método `depositar(valor)`: se `valor <= 0`, imprima 'Valor inválido' e dê `return`. Senão, some ao `#saldo`.
//    - Método `sacar(valor)`: se `valor > this.#saldo`, imprima 'Saldo insuficiente' e dê `return`. Senão, subtraia do `#saldo`.
//    - Getter `get saldo()` que retorna `this.#saldo`.
//    - Teste criando uma conta, depositando, sacando e imprimindo `conta.saldo`.
//
// 2. [Atividade 2 — Herança (extends + super)]
//    Crie `class ContaPoupanca extends ContaBancaria`:
//    - `constructor(titular, saldoInicial, taxaRendimento = 0.05)` usando `super(titular, saldoInicial)`.
//    - Método `renderJuros()`: calcula `const juros = this.saldo * this.taxaRendimento` e chama `this.depositar(juros)`.
//    - Teste criando uma `ContaPoupanca('David', 1000)`, chamando `renderJuros()` e imprimindo o novo `saldo`.

// Digite seu código abaixo:

class ContaBancaria {
    #saldo = 0;

    constructor(nome, saldoInicial = 0) {
        this.nome = nome;
        this.#saldo = saldoInicial;
    }

    sacar(valor) {
        if (valor > this.#saldo) {
            console.log('saldo insuficiente')
            return;
        }
        this.#saldo -= valor;
    }

    get saldo() {
        return this.#saldo
    }

}

const nubank = new ContaBancaria('Nubank', 500)
nubank.sacar(140)
console.log(`${nubank.nome}: R$ ${nubank.saldo}`)