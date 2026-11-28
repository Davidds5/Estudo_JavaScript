// ===================================================================
// 🎯 PRÁTICA: REST PARAMETERS (...numeros)
// ===================================================================

// Digite o seu código de teste aqui abaixo:

function fechaComanda(cliente, ...valores) {
    const total = valores.reduce((soma, valor) => soma + valor, 0);
    console.log(`Cliente: ${cliente} |tota: R$ ${total}`)
}
fechaComanda('Marcos', 1, 2, 4)
