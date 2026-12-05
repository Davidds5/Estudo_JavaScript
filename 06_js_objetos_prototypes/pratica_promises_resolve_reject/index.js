// ===================================================================
// 🎯 EXERCÍCIO RIGOROSO: PROMISES POR DENTRO (RESOLVE, REJECT & AWAIT)
// ===================================================================
// Execute com: node index.js
// Regra: ZERO uso de callbacks de fluxo. Use apenas new Promise, resolve, reject, async/await e try/catch.
//
// 1. [Entrega de Objeto via resolve + Validação com reject]
//    Crie `buscarBarbeiro(id)`:
//    - Retorna `new Promise((resolve, reject) => { ... })`.
//    - Use `setTimeout` de 300ms.
//    - Se `id <= 0` ou `!id`, chame `reject(new Error('ID de barbeiro inválido'))` e dê `return` para não continuar.
//    - Caso contrário, chame `resolve({ id, nome: 'Wesley', ativo: true })`.
//
// 2. [Encadeamento Real com Objeto Resolvido]
//    Crie `buscarAgenda(barbeiro)`:
//    - Retorna `new Promise((resolve, reject) => { ... })` com `setTimeout` de 200ms.
//    - Se `!barbeiro.ativo`, rejeite com `new Error('Barbeiro inativo')`.
//    - Senão, resolva com `{ barbeiro: barbeiro.nome, horarios: ['09:00', '10:30', '14:00'] }`.
//
// 3. [Consumo com async/await + try/catch/finally]
//    Crie `async function carregarPainel(id)`:
//    - Dentro de `try`, aguarde `buscarBarbeiro(id)` e depois `buscarAgenda(barbeiro)`.
//    - Imprima: `Painel: Wesley | Livres: 09:00, 10:30, 14:00`.
//    - No `catch (err)`, imprima: `Erro no painel: <err.message>`.
//    - No `finally`, imprima: `Consulta finalizada para ID <id>`.
//
// 4. [Teste os 2 cenários]
//    Chame `carregarPainel(1)` e `carregarPainel(0)`.

// Digite seu código abaixo:

function buscaBarbeiro(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!id || id <= 0) {
                reject(new Error('Id de barbeiro errado'))
                return;
            } else {
                resolve({ id, nome: 'wesley', ativo: true })
            }
        }, 300)
    })
}
function buscarAgenda(barbeiro) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!barbeiro.ativo) {
                reject(new Error('Barbeiro inativo!'))
                return;
            } else {
                resolve({ barbeiro: barbeiro.nome, horarios: ['09:00', '10:30', '14:00'] })
            }
        }, 200)
    })
}
async function carregarPainel(id) {
    try {
        const barbeiro = await buscaBarbeiro(id)
        const agenda = await buscarAgenda(barbeiro)

        console.log(`Painel: ${agenda.barbeiro} | Livres: ${agenda.horarios.join(', ')}`);
    } catch (error) {
        console.log(`Erro no painel: ${error.message}`)
    } finally {
        console.log(`Consulta finalizada para ID ${id}`)
    }
}

carregarPainel(1)
carregarPainel(0)