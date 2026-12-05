//atividade 02

// function pausar(ms) {
//     return new Promise((resolve) =>
//         setTimeout(resolve, ms))
// }

// async function sicronizaBanco() {
//     console.log('Conectando...')
//     await pausar(1000);
//     console.log('Sincronizando...')
// }

// sicronizaBanco()
function enviarPix(valor, saldo) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (valor <= 0) {
                reject(new Error('Valor invalido'))
                return;
            }
            if (valor > saldo) {
                reject(new Error('Saldo insufinciente'))
                return;
            }
            resolve({ valorEnviado: valor, novoSaldo: saldo - valor })
        }, 500)
    })
}

async function processaPagamento(valor, saldo) {
    try {
        const pix = await enviarPix(valor, saldo);
        console.log(`Pix de R$ ${pix.valorEnviado} feito | saldo: R$ ${pix.novoSaldo}`)
    } catch (err) {
        console.log(`Falha no pix: ${err.message}`)
    } finally {
        console.log('Extrato atualizado')
    }
}

processaPagamento(150, 500)
processaPagamento(900, 500)