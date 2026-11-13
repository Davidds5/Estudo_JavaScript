async function buscarCep() {
  // 1. fetch bate na API (Promise)
  const resposta = await fetch('https://viacep.com.br/ws/01001000/json/');

  // 2. converte pra JSON (Promise)
  const dados = await resposta.json();

  // 3. usa o dado pronto
  console.log(`Logradouro: ${dados.logradouro} - ${dados.bairro}`);
}
buscarCep();