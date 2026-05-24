// 1. Banco de dados Base (Valores de referência)
const sensDatabase = {
    'Samsung': { geral: 98, ponto: 92, m2x: 94, m4x: 100, awm: 50, olha: 80, dpi: 600, btn: '45%', vel: 'Máxima' },
    'iPhone': { geral: 100, ponto: 90, m2x: 100, m4x: 100, awm: 50, olha: 100, dpi: 'Padrão', btn: '42%', vel: '1.0s' },
    'Xiaomi': { geral: 92, ponto: 88, m2x: 95, m4x: 99, awm: 45, olha: 70, dpi: 720, btn: '48%', vel: 'Máxima' },
    'Motorola': { geral: 97, ponto: 95, m2x: 92, m4x: 98, awm: 50, olha: 75, dpi: 580, btn: '47%', vel: '8/10' }
};

// 2. Função para adicionar uma pequena variação aleatória (-1, 0 ou +1)
// Isso faz com que o app pareça estar calculando uma sensibilidade única agora.
function calibrar(valor) {
    if (typeof valor !== 'number') return valor;
    const variacao = Math.floor(Math.random() * 3) - 1; // Gera -1, 0 ou 1
    let novoValor = valor + variacao;
    
    // Garante que não passe de 100 nem fique menor que 40
    if (novoValor > 100) novoValor = 100;
    if (novoValor < 40) novoValor = 40;
    return novoValor;
}

// 3. Função para exibir os dados na tela
function renderSens(marca) {
    const display = document.getElementById('corpo-sens');
    const title = document.getElementById('titulo-marca');
    const status = document.getElementById('status-scan');
    const baseData = sensDatabase[marca];
    
    title.innerText = `OTIMIZAÇÃO: ${marca.toUpperCase()}`;
    status.innerText = "SISTEMA RECALIBRADO!";
    status.style.color = "#00ffcc";
    
    // Aplicando a calibração aleatória nos valores
    display.innerHTML = `
        <div class="item-sens"><span>GERAL</span> <span class="valor">${calibrar(baseData.geral)}</span></div>
        <div class="item-sens"><span>RED DOT</span> <span class="valor">${calibrar(baseData.ponto)}</span></div>
        <div class="item-sens"><span>MIRA 2X</span> <span class="valor">${calibrar(baseData.m2x)}</span></div>
        <div class="item-sens"><span>MIRA 4X</span> <span class="valor">${calibrar(baseData.m4x)}</span></div>
        <div class="item-sens"><span>MIRA AWM</span> <span class="valor">${calibrar(baseData.awm)}</span></div>
        <div class="item-sens"><span>OLHADINHA</span> <span class="valor">${calibrar(baseData.olha)}</span></div>
        <hr style="border: 0.1px solid rgba(255,255,255,0.05); margin: 10px 0;">
        <div class="item-sens"><span>DPI</span> <span class="valor">${baseData.dpi}</span></div>
        <div class="item-sens"><span>BOTÃO</span> <span class="valor">${baseData.btn}</span></div>
        <div class="item-sens"><span>PONTEIRO</span> <span class="valor">${baseData.vel}</span></div>
    `;
}

// 4. Função de Troca Manual
function gerarSens(marca) {
    const display = document.getElementById('corpo-sens');
    display.innerHTML = '<div class="loader"></div>';
    setTimeout(() => { renderSens(marca); }, 600);
}

// 5. LÓGICA DE REINICIALIZAÇÃO AUTOMÁTICA
window.onload = () => {
    // Sorteia uma marca da lista para começar
    const marcas = Object.keys(sensDatabase);
    const marcaSorteada = marcas[Math.floor(Math.random() * marcas.length)];
    
    console.log("[EliteSens] Reiniciando e sorteando nova calibração...");
    
    setTimeout(() => {
        // Gera a marca sorteada automaticamente com valores levemente diferentes
        renderSens(marcaSorteada);
    }, 2500);
};