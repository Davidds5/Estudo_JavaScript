const verificarDisponibilidade = (hora) => {
  return new Promise((resolve, rej) => {
    hora === '14:00' ? resolve('Livre') : rej('Horário indisponível');
  });
};

const processarPagamento = (valor) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ idTransacao: 'PIX-98765', status: 'PAGO' });
    }, 1000);
  });
};

const enviarMensagemWhatsapp = (msg) =>
  new Promise((resolve) => setTimeout(() => resolve('WhatsApp enviado com sucesso!'), 500))

async function realizarAgendamento(cliente, horario, valor) {
  console.log(`Iniciando agendamento para ${cliente}...`);

  try {
    await verificarDisponibilidade(horario);
    console.log(`Horario`)

    console.log('Processando PIX...')

    const pagamento = await processarPagamento(valor)
    console.log(`Pagamento aprovado! ID: ${pagamento.idTransacao}`);

    const aviso = await enviarMensagemWhatsapp(`Novo corte agendado para ${cliente} as ${horario}`)
    console.log(aviso)

    return { sucesso: true, cliente, horario, id: pagamento.idTransacao };
  } catch (erro) {
    console.error('Falha no agendamento: ', erro);
    return { sucesso: false, motivo: erro }
  } finally {
    console.log('Processo finalizado')
  }
}

realizarAgendamento('David', '14:00', 45)