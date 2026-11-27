function agendaHorario(cliente, horarios) {
    if (!cliente) {
        throw new Error('O nome do cliente e obrigatorio');

    }
    if (horarios < 8 || horarios > 19) {
        throw new Error(`Horario ${horarios}h indisponivel! A barbearia funciona das 8h as 19h`)
    }
    return `Agendamento confirmado para ${cliente} as ${horarios}`
}

console.log('Primeiro Teste')
try {
    const resposta = agendaHorario('Wesley', 10)
    console.log(resposta)
} catch (erro) {
    console.log('Ocorreu um erro: ', erro.message)
} finally {
    console.log('Limpando loading da tela (sempre executada).');
}


console.log('Segundo Teste')
try {
    const resposta = agendaHorario('Marcos', 20);
    console.log(resposta)

} catch (erro) {
    console.log('Ocorreu um erro: ', erro.message)
} finally {
    console.log('Limpando loading da tela (sempre executada).');
}