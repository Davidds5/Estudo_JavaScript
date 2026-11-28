// ===================================================================
// 🎯 PRÁTICA DO ZERO: DOM APIs
// ===================================================================

// Digite o seu código de teste aqui abaixo:

const titulo = document.querySelector('#titulo')
const button = document.querySelector('#btn-mudar')

titulo.textContent = 'Bem vindo ao Barbeiro'
titulo.style.color = 'gold';

button.addEventListener('click', () => {
    titulo.textContent = 'Voce clicou no button'
    titulo.style.color = 'green'

    const novoItem = document.createElement('p')
    novoItem.textContent = 'Novo cliente na fila';
    document.body.appendChild(novoItem)
})
