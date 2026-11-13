async function buscaUsuario(id) {
  try {
    const busca = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    if (!busca.ok) {
      throw new Error('usuario nao encotrado em banco')
    }

    const dados = await busca.json();

    console.log(`Nome: ${dados.name} | Email: ${dados.email}`)
  } catch (erro) {
    console.log('usuario nao foi encotrado');
  }

}
buscaUsuario(1)
buscaUsuario(999)