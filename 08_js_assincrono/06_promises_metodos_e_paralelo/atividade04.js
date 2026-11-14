async function carregaPainelGeneral() {
    const buscaUsuarios = fetch('https://jsonplaceholder.typicode.com/users').then(r => r.json());
    const buscaTarefas = fetch('https://jsonplaceholder.typicode.com/todos').then(r => r.json());

    const [usuarios, tarefas] = await Promise.all([buscaUsuarios, buscaTarefas])

    console.log('Painel carregado em paralelo!')
    console.log(`Total de clientes: ${usuarios.length}`)
    console.log(`Total de tarefas no sistema: ${tarefas.length}`)
}

carregaPainelGeneral()