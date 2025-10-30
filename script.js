document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Mágica do Botão ---
    const botaoMagia = document.getElementById('botao-magia');
    const secaoHeroi = document.getElementById('introducao');
    const coresMagicas = ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3']; // Cores do Arco-Íris
    let corIndex = 0;

    botaoMagia.addEventListener('click', () => {
        // Altera a cor de fundo da seção herói
        secaoHeroi.style.backgroundImage = `linear-gradient(45deg, ${coresMagicas[corIndex]}, ${coresMagicas[(corIndex + 1) % coresMagicas.length]})`;
        corIndex = (corIndex + 1) % coresMagicas.length;

        // Adiciona um feedback visual
        alert('Tocou na Amizade! ✨');
    });

    // --- 2. Cores Dinâmicas dos Cartões ---
    const cartoes = document.querySelectorAll('.cartao');
    cartoes.forEach(cartao => {
        const corPony = cartao.getAttribute('data-pony-cor');
        const titulo = cartao.querySelector('h4');

        // Define a cor do título com base no atributo do cartão
        if (titulo) {
            titulo.style.color = corPony;
        }
    });

    // --- 3. Estrelas no Céu de Equestria ---
    const ceuEquestria = document.getElementById('ceu-de-equestria');
    const numEstrelas = 30;

    // Remove a nota de que o JS irá adicionar estrelas
    const nota = ceuEquestria.querySelector('.nota-js');
    if (nota) {
        ceuEquestria.removeChild(nota);
    }

    for (let i = 0; i < numEstrelas; i++) {
        // Cria um novo elemento de estrela
        const estrela = document.createElement('div');
        estrela.classList.add('estrela');

        // Posição aleatória
        const x = Math.random() * 100; // 0 a 100%
        const y = Math.random() * 100; // 0 a 100%

        // Tamanho aleatório para variar o brilho
        const tamanho = Math.floor(Math.random() * 4) + 2; // 2 a 5px

        estrela.style.left = `${x}%`;
        estrela.style.top = `${y}%`;
        estrela.style.width = `${tamanho}px`;
        estrela.style.height = `${tamanho}px`;

        // Duração de animação aleatória para um efeito de piscar mais natural
        estrela.style.animationDelay = `${Math.random() * 1.5}s`;
        
        ceuEquestria.appendChild(estrela);
    }
});