// Variáveis para controle de tamanho de fonte
let tamanhoFonteBase = 16;
const maxFonte = 24;
const minFonte = 12;

// Selecionando os elementos HTML
const htmlElement = document.documentElement;
const btnAumentar = document.getElementById('btn-aumentar-fonte');
const btnDiminuir = document.getElementById('btn-diminuir-fonte');
const btnAltoContraste = document.getElementById('btn-alto-contraste');
const bodyElement = document.body;

// Função para aumentar a fonte
btnAumentar.addEventListener('click', () => {
    if (tamanhoFonteBase < maxFonte) {
        tamanhoFonteBase += 2;
        htmlElement.style.fontSize = tamanhoFonteBase + 'px';
    }
});

// Função para diminuir a fonte
btnDiminuir.addEventListener('click', () => {
    if (tamanhoFonteBase > minFonte) {
        tamanhoFonteBase -= 2;
        htmlElement.style.fontSize = tamanhoFonteBase + 'px';
    }
});

// Função para alternar o Alto Contraste
btnAltoContraste.addEventListener('click', () => {
    bodyElement.classList.toggle('alto-contraste');
    
    // Atualiza a leitura para o leitor de tela saber o estado atual
    if (bodyElement.classList.contains('alto-contraste')) {
        btnAltoContraste.setAttribute('aria-pressed', 'true');
    } else {
        btnAltoContraste.setAttribute('aria-pressed', 'false');
    }
});