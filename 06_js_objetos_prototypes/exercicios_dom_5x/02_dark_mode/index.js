// ===================================================================
// 🎯 DESAFIO 2: MODO ESCURO (CLASSLIST.TOGGLE & CONTAINS)
// ===================================================================
// Missão:
// 1. Selecione #btn-tema.
// 2. No clique do botão, use document.body.classList.toggle('dark').
// 3. Use if (document.body.classList.contains('dark')):
//    - Se true, mude o textContent do botão para 'Ativar Modo Claro'.
//    - Se false, mude para 'Ativar Modo Escuro'.

// Digite seu código abaixo:

const buttonTema = document.querySelector('#btn-tema');

buttonTema.addEventListener('click', () => {
    document.body.classList.toggle('dark')

    if (docume.classList.contains('dark')) {
        buttonTema.textContent = 'Ativar Modo Claro'
    } else {
        buttonTema.textContent = 'Ativa Modo Escuro'
    }

})