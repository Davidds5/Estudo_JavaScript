// ===================================================================
// 🎯 PRÁTICA: FETCH API (GET e POST com async/await + try/catch)
// ===================================================================
// Execute com: node index.js
//
// 1. [Atividade 1 — GET simples + res.ok]
//    Crie `async function buscarCep(cep)`:
//    - Envolva tudo em `try { ... } catch (err) { ... }`.
//    - Faça `const res = await fetch(\`https://viacep.com.br/ws/${cep}/json/\`)`.
//    - Cheque `if (!res.ok) throw new Error('Erro na requisição')`.
//    - Converta com `const dados = await res.json()`.
//    - Se `dados.erro` for `true`, dê `throw new Error('CEP não encontrado')`.
//    - Imprima: `${dados.logradouro} - ${dados.localidade}/${dados.uf}`.
//    - No `catch (err)`, imprima: `Erro no CEP: ${err.message}`.
//    - Teste chamando `buscarCep('01001000')` e `buscarCep('00000000')`.
//
// 2. [Atividade 2 — POST com headers e JSON.stringify]
//    Crie `async function criarLancamento(titulo, valor)`:
//    - Envolva tudo em `try { ... } catch (err) { ... }`.
//    - Faça `fetch('https://jsonplaceholder.typicode.com/posts', { ... })` com:
//      * `method: 'POST'`
//      * `headers: { 'Content-Type': 'application/json' }`
//      * `body: JSON.stringify({ titulo, valor })`
//    - Cheque `if (!res.ok) throw new Error(\`Erro HTTP: ${res.status}\`)`.
//    - Converta com `const dados = await res.json()` e imprima `dados`.
//    - No `catch (err)`, imprima: `Erro ao criar lançamento: ${err.message}`.
//    - Teste chamando `criarLancamento('Corte + Barba', 75)`.

// Digite seu código abaixo:

async function buscaCep(cep) {
    try {
        const resp = await fetch(`https://viacep.com.br/ws/${cep}/json/`)

        if (!resp.ok) {
            throw new Error('Erro na requisicao')
        }

        const dados = await resp.json();
        if (dados.erro) {
            throw new Error('CEP nao encotrado')
        }
        console.log(`${dados.logradouro} - ${dados.localidade}/${dados.uf}`)
    } catch (err) {
        console.log('Erro no CEP: ', err.message)
    }

}

buscaCep('01001000')
buscaCep('00000000')


async function criarLancamento(titulo, valor) {
    try {
        const resp = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ titulo, valor })

        })

        if (!resp.ok) {
            throw new Error(`Erro HTTP: ${resp.status}`)
        }
        const dados = await resp.json();
        console.log(dados)

    } catch (err) {
        console.log(`Erro ao criar lancamento: ${err.message}`)

    }

}

criarLancamento('Corte + Barba', 75)