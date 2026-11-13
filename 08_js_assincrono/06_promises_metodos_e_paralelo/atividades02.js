async function listaTarefasPendentes() {
    const resultado = await fetch('https://jsonplaceholder.typicode.com/todos')

    const dados = await resultado.json();

    if (dados.completed === false) {
        console.log(dados.slice(0, 5))

    }
    fo
}