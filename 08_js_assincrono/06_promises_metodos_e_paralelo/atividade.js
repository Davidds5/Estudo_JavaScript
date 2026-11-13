async function criarAgendamento(cliente, servico, valor) {
    const result = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cliente, servico, valor, data: '2026-11-14' })
    })

    const dados = await result.json();

    console.log('Agemdamento salvo com sucesso:', dados)
}
criarAgendamento('Luiz', 'Corte degrade', 50)

