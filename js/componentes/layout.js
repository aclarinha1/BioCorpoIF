async function carregarComponente(elemento, arquivo) {
    const destino = document.getElementById(elemento);

    if (!destino) return;

    try {
        const resposta = await fetch(arquivo);

        if (!resposta.ok) {
            throw new Error(`Erro ao carregar ${arquivo}`);
        }

        const conteudo = await resposta.text();

        destino.innerHTML = conteudo;

    } catch (erro) {
        console.error(erro);
    }
}

function rolarParaSecao() {
    const hash = window.location.hash;

    if (hash) {
        const secao = document.getElementById(hash.substring(1));

        if (secao) {
            secao.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
}

document.addEventListener('DOMContentLoaded', async () => {

    await carregarComponente('menu', 'componentes/menu.html');

    await Promise.all([
        carregarComponente('sobre', 'sobre.html'),
        carregarComponente('explorar', 'explorar.html')
    ]);

    rolarParaSecao();

});