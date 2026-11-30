// ===================================================================
// 🎯 PRÁTICA RÁPIDA: LOCALSTORAGE (PERSISTÊNCIA COM JSON + TRY/CATCH)
// ===================================================================
// Missão (abra o index.html no navegador e teste recarregar com F5):
//
// 1. Selecione `#nome-barbeiro`, `#btn-salvar`, `#btn-limpar` e `#status`.
// 2. Crie uma função `carregarSalvo()` que leia `localStorage.getItem('barbeiro_config')`,
//    faça `JSON.parse` dentro de `try / catch` (se existir) e mostre no `#status`.
//    Chame `carregarSalvo()` assim que o script abrir.
// 3. No clique de `#btn-salvar`, monte `{ nome: input.value.trim(), salvoEm: Date.now() }`
//    (barrando se vazio), salve com `localStorage.setItem('barbeiro_config', JSON.stringify(...))`
//    e atualize `#status`.
// 4. No clique de `#btn-limpar`, remova com `localStorage.removeItem('barbeiro_config')`
//    e restaure o texto padrão do `#status`.

// Digite seu código abaixo:
