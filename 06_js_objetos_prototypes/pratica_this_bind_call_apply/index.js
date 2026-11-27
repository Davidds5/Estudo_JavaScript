// ===================================================================
// 🎯 PRÁTICA INTERMEDIÁRIA: ENTENDENDO O 'THIS', BIND, CALL E APPLY
// ===================================================================

const wesley = {
    nome: 'Wesley Barber',
    cortar(servico, preco) {
        console.log(`${this.nome} realizou: ${servico} por R$${preco}`);
    }
};

const marcos = {
    nome: 'Marcos Aprendiz'
};

console.log('--- 1. CHAMADA NORMAL (this = wesley) ---');
wesley.cortar('Degradê Navalhado', 40);


console.log('\n--- 2. O PROBLEMA: PERDENDO O THIS ---');
const acaoSolta = wesley.cortar;
// Tente descomentar a linha abaixo para ver o que acontece:
// acaoSolta('Barba', 30); // Vai dar: "undefined realizou: Barba por R$30"


console.log('\n--- 3. BIND (AMARRA O THIS E CRIA UMA NOVA FUNÇÃO) ---');
// .bind(marcos) cria uma função nova onde o 'this' SEMPRE será o marcos:
const cortarMarcos = wesley.cortar.bind(marcos);
cortarMarcos('Cabelo Simples', 35);
cortarMarcos('Sobrancelha', 15);


console.log('\n--- 4. CALL (EXECUTA NA HORA PASSANDO ARGUMENTOS COM VÍRGULA) ---');
// Empresta a função do wesley para o marcos e executa AGORA:
wesley.cortar.call(marcos, 'Barba Terapia', 50);


console.log('\n--- 5. APPLY (EXECUTA NA HORA PASSANDO ARGUMENTOS EM UM ARRAY [ ]) ---');
// Mesma coisa do CALL, mas os argumentos vão dentro de uma lista [ ]:
const dadosServico = ['Combo Completo', 80];
wesley.cortar.apply(marcos, dadosServico);
