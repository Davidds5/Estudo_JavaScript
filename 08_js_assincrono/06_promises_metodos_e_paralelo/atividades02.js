async function listaTarefasPendentes() {
    const resultado = await fetch('https://jsonplaceholder.typicode.com/todos')

    const dados = await resultado.json();

    const pendentes = dados.filter(tarefa => tarefa.completed === false);

    const cincoPrimeiras = pendentes.slice(0, 5)

    cincoPrimeiras.forEach(tarefa => {
        console.log(`[PENDENTE] ID: ${tarefa.id}: ${tarefa.title}`)


    });

}

listaTarefasPendentes();