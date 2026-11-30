// ===================================================================
// 🎯 DESAFIO 5: EVENTO 'INPUT' EM TEMPO REAL & VALIDAÇÃO
// ===================================================================
// Missão:
// 1. Selecione #bio, #contador e #btn-enviar.
// 2. Adicione o evento 'input' no #bio (dispara a cada letra digitada!).
// 3. Calcule const tamanho = bio.value.length;
// 4. Atualize #contador para: `${tamanho} / 50 caracteres`.
// 5. Se tamanho >= 40, deixe bio.style.color / contador.style.color = 'red', senão 'black'.
// 6. Se bio.value.trim().length === 0, deixe btnEnviar.disabled = true, senão false.

// Digite seu código abaixo:

const bio = document.querySelector('#bio');
const contador = document.querySelector('#contador');
const buttonEnviar = document.querySelector('#btn-enviar');

bio.addEventListener('input', () => {
    const tamanho = bio.value.length;
    contador.textContent = `${tamanho} / 50 caracteres`;

    if (tamanho >= 40) {
        bio.style.color = 'red';
        contador.style.color = 'red';
    } else {
        bio.style.color = 'black';
        contador.style.color = 'black';
    }


    if (bio.value.trim().length === 0) {
        buttonEnviar.disabled = true;

    } else {
        buttonEnviar.disabled = false;
    }

})