// ===================================================================
// 🎯 DESAFIO 3: SELETOR DE SERVIÇO (QUERYSELECTORALL & TARGET)
// ===================================================================
// Missão:
// 1. Selecione #vitrine, #resumo e todos os .card (querySelectorAll('.card')).
// 2. Adicione um 'click' na #vitrine.
// 3. Verifique se evento.target.classList.contains('card').
// 4. Se sim:
//    - Remova a classe 'selecionado' de TODOS os cards (use forEach).
//    - Adicione a classe 'selecionado' só no evento.target.
//    - Atualize o texto de #resumo com o textContent do card clicado!

// Digite seu código abaixo:

const vitrine = document.querySelector('#vitrine');
const resumo = document.querySelector('#resumo')
const card = document.querySelectorAll('.card')


vitrine.addEventListener('click', (evento) => {
    if (evento.target.classList.contains('card')) {

        card.forEach((elemnto) => {
            elemnto.classList.remove('selecionado')

        })
        evento.target.classList.add('selecionado');


        resumo.textContent = evento.target.textContent;
    }

})