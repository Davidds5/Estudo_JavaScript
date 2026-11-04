const barbeiro = {
    nome: 'Luiz',
    especialidade: 'Degrade',
    cortesHoje: 0,

    realizarCorte() {
        this.cortesHoje++;
        return `✂️ ${this.nome} realizou mais um corte! Total hoje: ${this.cortesHoje}`;
    }

};

console.log(barbeiro.nome)
const campoDinamico = 'especialidade';
console.log(barbeiro[campoDinamico])


console.log(barbeiro.realizarCorte())

barbeiro.telefone = '11 9000000000000'
Object.freeze(barbeiro)
barbeiro.nome = 'Nao sei'
console.log(barbeiro)