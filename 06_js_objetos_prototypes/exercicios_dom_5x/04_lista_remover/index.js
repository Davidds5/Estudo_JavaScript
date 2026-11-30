// ===================================================================
// 🎯 DESAFIO 4: CRIAR ITEM + BOTÃO REMOVER (.remove())
// ===================================================================
// Missão:
// 1. Selecione #form-tarefa, #input-tarefa e #lista.
// 2. No 'submit' do form (não esqueça preventDefault() e checar .trim()):
//    - Crie uma <li> (createElement('li')).
//    - Crie um <span> com o texto do input (para separar texto do botão).
//    - Crie um <button> com texto 'X' e adicione a classe 'btn-apagar' (btn.classList.add('btn-apagar')).
//    - Coloque o <span> e o <button> dentro da <li> (li.appendChild(...)).
//    - Coloque a <li> na #lista e limpe o input.
// 3. No 'click' da #lista:
//    - Se evento.target.classList.contains('btn-apagar'), remova a <li> inteira
//      usando evento.target.parentElement.remove()!

// Digite seu código abaixo:


const formTarefa = document.querySelector('#form-tarefa');
const inputTarefa = document.querySelector('#input-tarefa')
const lista = document.querySelector('#lista')

formTarefa.addEventListener('submit', (evento) => {
    evento.preventDefault();
    if (!inputTarefa.value.trim()) {
        return
    }
    const li = document.createElement('li');

    const span = document.createElement('span')
    span.textContent = inputTarefa.value

    const button = document.createElement('button');
    button.textContent = 'X';
    button.classList.add('btn-apagar')

    li.appendChild(span)
    li.appendChild(button)

    lista.appendChild(li);


    inputTarefa.value = '';

})

lista.addEventListener('click', (evento) => {
    if (evento.target.classList.contains('btn-apagar')) {
        evento.target.parentElement.remove()
    }
})