// ===================================================================
// 🎯 PRÁTICA: ESCOPO E PILHA DE FUNÇÕES (CALL STACK)
// ===================================================================

// Digite o seu código aqui abaixo para testar escopo e pilha de chamadas:

// const barbeiro = 'marcos';
// function mostraBarbeiro() {
//     console.log(barbeiro)
// }
// function executar() {
//     const barbeiro = 'Luiz';
//     mostraBarbeiro();
// }
// executar()


function criaCaixa(saldoInicial) {
    let saldo = saldoInicial;

    return function entraDinheiro(valor) {
        saldo += valor;
        console.log(`Saldo atual na caixa: R$ ${saldo}`)
    };
}

const caixaWesley = criaCaixa(100)