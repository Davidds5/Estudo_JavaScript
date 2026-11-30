// ===================================================================
// 🎯 PRÁTICA DOM: FORMULÁRIOS, CLASSLIST, CREATEELEMENT E EVENTOS
// ===================================================================

// Digite o seu código aqui abaixo:

const form = document.querySelector('#form-cliente');
const input = document.querySelector('#input-nome');
const lista = document.querySelector('#lista-fila');

form.addEventListener('submit', (evento) => {
    evento.preventDefault();

    if (!input.value.trim()) {
        return
    }
    const texto = document.createElement('li')
    texto.textContent = input.value;

    lista.appendChild(texto);
    console.log('Texto digitado: ', texto)

    input.value = ''
})

lista.addEventListener('click', (evento) => {
    if (evento.target.tagName === 'LI') {
        evento.target.classList.toggle('concluido')
    }
})