// ==========================================================
// 🎯 PRÁTICA: OBJETOS MODERNOS (DESESTRUTURAÇÃO, SPREAD & KEYS)
// ==========================================================

const agendamento = {
    id: 101,
    cliente: 'Marcos',
    servico: 'Corte + Barba',
    preco: 65,
    status: 'pendente'
};

// 1. DESESTRUTURAÇÃO SIMPLES:
// Extraia 'cliente' e 'servico' do objeto 'agendamento' em uma linha e dê console.log nos dois.

const { cliente, servico } = agendamento;
console.log(cliente, servico)

// 2. DESESTRUTURAÇÃO COM RENOMEAÇÃO E VALOR PADRÃO:
// Extraia 'preco' renomeando para 'valorFinal', e extraia 'gorjeta' com valor padrão 0.
// Dê console.log nos dois.
const { preco: valorFinal, gorjeta = 0 } = agendamento
console.log(valorFinal, gorjeta)


// 3. SPREAD OPERATOR (...):
// Crie uma nova constante 'agendamentoConfirmado' clonando tudo de 'agendamento',
// mas alterando 'status' para 'confirmado' e adicionando 'pago: true'.
// Imprima os dois objetos para provar que o 'agendamento' original NÃO mudou!
const agendamentoConfirmado = { ...agendamento, status: 'confirmado', pago: true }


// 4. INSPEÇÃO DE OBJETOS:
// Mostre no console:
// - Apenas as chaves de 'agendamentoConfirmado' (Object.keys)
// - Apenas os valores de 'agendamentoConfirmado' (Object.values)

console.log(Object.keys(agendamentoConfirmado))
console.log(Object.values(agendamentoConfirmado))
console.log(Object.entries(agendamentoConfirmado))