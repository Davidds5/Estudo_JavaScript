// ===================================================================
// 🎯 DESAFIO 1: CONTADOR DE CLIQUES
// ===================================================================
// Missão:
// 1. Selecione #numero, #btn-mais, #btn-menos e #btn-zerar.
// 2. Crie uma variável: let contagem = 0;
// 3. No clique do #btn-mais: some +1 em contagem e atualize o textContent de #numero.
// 4. No clique do #btn-menos: diminua -1 (dica: não deixe ficar menor que 0, ou deixe vermelho se < 0!).
// 5. No clique do #btn-zerar: volte contagem para 0 e atualize #numero.

// Digite seu código abaixo:

const numero = document.querySelector('#numero');
const buttonMais = document.querySelector('#btn-mais');
const buttonMenos = document.querySelector('#btn-menos');
const buttonZerar = document.querySelector('#btn-zerar');

let contagem = 0;


buttonMais.addEventListener('click', () => {
    contagem += 1;
    numero.textContent = contagem;
})

buttonMenos.addEventListener('click', () => {
    if (contagem <= 0) {
        return
    }
    contagem -= 1;
    numero.textContent = contagem;
})


buttonZerar.addEventListener('click', () => {
    contagem = 0;
    numero.textContent = contagem;

})