// ==============================================================================
// 🎯 ATIVIDADE: CONSTRUTORES, PROTOTYPES E DESCRITORES NO BARBERPRO
// ==============================================================================

// --- PASSO 1: FUNÇÃO CONSTRUTORA ---
// Crie a função construtora 'ServicoBarber' que recebe (nome, preco).
// Lembre-se: aqui dentro vão APENAS os atributos (this.nome e this.preco).
// Digite seu código aqui:

function ServicoBarber(nome, preco) {
    this.nome = nome;
    this.preco = preco;
}


// --- PASSO 2: MÉTODOS NO PROTOTYPE (COMPARTILHADOS) ---
// Adicione no 'ServicoBarber.prototype' o método 'aplicarDesconto(porcentagem)'.
// Fórmula: this.preco -= this.preco * (porcentagem / 100);
// Digite seu código aqui:


ServicoBarber.prototype.aplicarDesconto = function (porcentagem) {
    this.preco -= this.preco * (porcentagem / 100);

}

// Adicione no 'ServicoBarber.prototype' o método 'exibirResumo()'.
// Deve retornar a string: `Serviço: ${this.nome} | Preço: R$ ${this.preco.toFixed(2)}`
// Digite seu código aqui:

ServicoBarber.prototype.exibirResumo = function () {
    return `Servico: ${this.nome} | Preco: ${this.preco.toFixed(2)}`
}



// --- PASSO 3: CRIANDO OBJETO COM OBJECT.CREATE & DESCRITORES ---
// Crie a constante 'corteNavalhado' usando Object.create(ServicoBarber.prototype, { ... })
// Configure as propriedades:
// 1. 'id': com value 'SRV-99', enumerable true, writable false, configurable false.
// 2. 'nome': com value 'Degradê Navalhado', enumerable true, writable true.
// 3. 'preco': com enumerable true, configurable true, e com:
//       • get: retornando this._preco
//       • set: recebendo (valor), validando se é número e > 0, e gravando em this._preco
// Digite seu código aqui:
const corteNavalhado = Object.create(ServicoBarber.prototype, {
    id: {
        value: 'SRV-99',
        enumerable: true,
        writable: false,
        configurable: false,

    },
    nome: {
        value: 'degrade Navalhados',
        enumerable: true,
        writable: true,
    },
    preco: {
        enumerable: true,
        configurable: true,

        get: function () {
            return this._preco
        },

        set: function (valor) {
            if (typeof valor !== 'number' || valor <= 0) {
                console.log('Numero menor ou igual a zero invalido')
                return;
            }
            this._preco = valor;

        }
    }
})



// --- PASSO 4: TESTES NO TERMINAL ---
// 1. Atribua o preço inicial de 80: corteNavalhado.preco = 80;
// 2. Tente passar um preço inválido para testar sua validação: corteNavalhado.preco = -20;
// 3. Aplique 15% de desconto: corteNavalhado.aplicarDesconto(15);
// 4. Imprima no console o resumo: console.log(corteNavalhado.exibirResumo());
// 5. Verifique a herança: console.log(Object.getPrototypeOf(corteNavalhado) === ServicoBarber.prototype);
// Digite seus testes aqui:


corteNavalhado.preco = 80;
console.log(corteNavalhado.preco)

corteNavalhado.preco = -10;
console.log(corteNavalhado.preco)

corteNavalhado.aplicarDesconto(15)
console.log(corteNavalhado.exibirResumo())
console.log(Object.getPrototypeOf(corteNavalhado) === ServicoBarber.prototype)

