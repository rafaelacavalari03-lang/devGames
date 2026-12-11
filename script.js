// ======================================================
// 🎮 DEV GAMES — SENAC SÃO LEOPOLDO
// ======================================================

// ARRAYS: armazenam vários valores em uma única variável.
// Cada índice representa o mesmo jogo nos três arrays.
// Lembre-se: os índices começam em 0.

const nomes = [
    'God of War Ragnarök',
    'Spider-Man 2',
    'EA Sports FC 26',
    'Gran Turismo 7',
    'Hogwarts Legacy',
    'The Last of Us Part I'
];

const precos = [199.90, 249.90, 299.90, 179.90, 149.90, 199.90];

// Inicialmente, nenhum jogo foi adicionado ao carrinho.
let quantidades = [0, 0, 0, 0, 0, 0];

// Exemplo:
// nomes[0]       → God of War Ragnarök
// precos[0]      → 199.90
// quantidades[0] → 0


// ======================================================
// 1. ADICIONAR JOGO
// ======================================================

// Uma função é um bloco de código que realiza uma tarefa.
// O parâmetro "indice" recebe a posição do jogo escolhido.
// Exemplo de chamada: adicionarJogo(0).

function adicionarJogo(indice) {

    // Pega a quantidade atual e soma 1.
    // Exemplo: se a quantidade era 2, passa a ser 3.
    quantidades[indice] = quantidades[indice] + 1;

    // Chama outra função para atualizar o HTML.
    atualizarTela();
}


// ======================================================
// 2. REMOVER JOGO
// ======================================================

function removerJogo(indice) {

    // O if verifica se a quantidade é maior que zero.
    // Isso impede que a quantidade fique negativa.
    if (quantidades[indice] > 0) {

        // Subtrai uma unidade da quantidade atual.
        quantidades[indice] = quantidades[indice] - 1;
    }

    atualizarTela();
}


// ======================================================
// 3. CALCULAR SUBTOTAL
// ======================================================

// Esta função não recebe parâmetros, pois utiliza
// os arrays que já foram declarados.

function calcularSubtotal() {

    // Variável que acumula os valores da compra.
    let subtotal = 0;

    // FOR: estrutura que repete instruções.
    // let i = 0       → começa na posição zero.
    // precos.length   → quantidade de elementos do array.
    // i++             → aumenta i em uma unidade.

    for (let i = 0; i < precos.length; i++) {

        // Multiplica o preço pela quantidade e acumula.
        // Exemplo: 199.90 * 2 = 399.80.
        subtotal = subtotal + precos[i] * quantidades[i];
    }

    // RETURN: devolve o resultado para quem chamou a função.
    return subtotal;
}


// ======================================================
// 4. CALCULAR DESCONTO
// ======================================================

// Recebe o subtotal como parâmetro.
// Exemplo: calcularDesconto(200).

function calcularDesconto(subtotal) {

    let percentual = 0;

    // DOM: permite que o JavaScript acesse o HTML.
    // document       → representa o documento HTML.
    // getElementById → procura um elemento pelo seu id.
    // value          → captura o valor de um campo.

    let pagamento = document.getElementById('pagamento').value;

    // trim()        → remove espaços do início e do final.
    // toUpperCase() → transforma o texto em maiúsculas.
    // Exemplo: " dev10 " transforma-se em "DEV10".

    let cupom = document.getElementById('cupom')
        .value.trim().toUpperCase();

    // === compara se os valores e tipos são iguais.
    // Se o pagamento for Pix, adiciona 5% de desconto.
    if (pagamento === 'pix') {
        percentual = percentual + 0.05;
    }

    // Se o cupom estiver correto, adiciona mais 10%.
    if (cupom === 'DEV10') {
        percentual = percentual + 0.10;
    }

    // Os descontos são cumulativos: 5% + 10% = 15%.
    // Exemplo: 200 * 0.15 = 30 reais de desconto.

    return subtotal * percentual;
}


// ======================================================
// 5. CALCULAR TOTAL
// ======================================================

function calcularTotal() {

    // Chama a função e guarda o valor retornado.
    let subtotal = calcularSubtotal();

    // Subtrai o desconto do subtotal.
    // Exemplo: 200 - 30 = 170.
    return subtotal - calcularDesconto(subtotal);
}


// ======================================================
// 6. FORMATAR MOEDA
// ======================================================

// Recebe um número e devolve um texto em reais.
// Exemplo: formatarMoeda(199.9) → R$ 199,90.

function formatarMoeda(valor) {

    // toLocaleString() é um método nativo do JavaScript.
    // pt-BR    → padrão brasileiro.
    // currency → formatação monetária.
    // BRL      → Real brasileiro.

    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}


// ======================================================
// 7. ATUALIZAR A TELA
// ======================================================

// Esta função conecta os dados do JavaScript ao HTML.
// Sempre que o carrinho mudar, ela deverá ser executada.

function atualizarTela() {

    // Localiza o elemento HTML com id="lista".
    let lista = document.getElementById('lista');

    // textContent permite alterar o texto de um elemento.
    // As aspas vazias limpam o conteúdo anterior.
    lista.textContent = '';

    document.getElementById('mensagem').textContent = '';

    // Percorre todos os jogos do catálogo.
    for (let i = 0; i < nomes.length; i++) {

        // O operador + também permite juntar textos.
        // 'qtd' + 0 → 'qtd0'
        // 'qtd' + 1 → 'qtd1'
        // Assim, localizamos o elemento de cada jogo.

        document.getElementById('qtd' + i)
            .textContent = quantidades[i];

        // Mostra no carrinho somente os jogos selecionados.
        if (quantidades[i] > 0) {

            // createElement() cria um elemento HTML.
            // li representa um item de lista.
            let item = document.createElement('li');

            // Monta o texto com quantidade, nome e preço.
            // Exemplo: 2 × Spider-Man 2 — R$ 499,80.

            item.textContent = quantidades[i] +
                ' × ' + nomes[i] +
                ' — ' + formatarMoeda(precos[i] * quantidades[i]);

            // appendChild() adiciona o item dentro da lista.
            lista.appendChild(item);
        }
    }

    // Calcula o subtotal utilizando a função já criada.
    let subtotal = calcularSubtotal();

    // Verifica se o carrinho está vazio.
    if (subtotal === 0) {
        lista.textContent = 'Seu carrinho está vazio.';
    }

    // Captura o cupom digitado pelo cliente.
    let cupom = document.getElementById('cupom')
        .value.trim().toUpperCase();

    // Localiza o elemento que apresentará o aviso.
    let aviso = document.getElementById('avisoCupom');

    // IF      → se a condição for verdadeira.
    // ELSE IF → verifica outra condição.
    // ELSE    → caso nenhuma condição seja verdadeira.

    if (cupom === 'DEV10') {
        aviso.textContent = 'Cupom válido!';

    } else if (cupom !== '') {

        // !== significa diferente de (valor ou tipo).
        aviso.textContent = 'Cupom inválido.';

    } else {
        aviso.textContent = '';
    }

    // Atualiza os valores apresentados no HTML.
    // Primeiro calcula, depois formata e, por fim, exibe.

    document.getElementById('subtotal')
        .textContent = formatarMoeda(subtotal);

    document.getElementById('desconto')
        .textContent = formatarMoeda(calcularDesconto(subtotal));

    document.getElementById('total')
        .textContent = formatarMoeda(calcularTotal());
}


// ======================================================
// 8. FINALIZAR COMPRA
// ======================================================

// Simula uma compra. Nenhum pagamento real é realizado.

function finalizarCompra() {

    // Localiza o elemento responsável pela mensagem.
    let mensagem = document.getElementById('mensagem');

    // Se o subtotal for zero, o carrinho está vazio.
    if (calcularSubtotal() === 0) {

        mensagem.textContent = 'Adicione pelo menos um jogo.';

    } else {

        // Caso contrário, apresenta o total da compra.
        mensagem.textContent = 'Compra simulada com sucesso! Total: '
            + formatarMoeda(calcularTotal());
    }
}


// ======================================================
// 9. LIMPAR CARRINHO
// ======================================================

function limparCarrinho() {

    // Percorre o array e atribui zero a todas as posições.
    // Antes:  [2, 1, 0, 3, 0, 1]
    // Depois: [0, 0, 0, 0, 0, 0]

    for (let i = 0; i < quantidades.length; i++) {
        quantidades[i] = 0;
    }

    // Limpa o campo do cupom.
    document.getElementById('cupom').value = '';

    // Define Pix como forma de pagamento inicial.
    document.getElementById('pagamento').value = 'pix';

    // Atualiza as informações na página.
    atualizarTela();
}


// ======================================================
// 10. INICIAR O PROGRAMA
// ======================================================

// Criar uma função não significa executá-la.
// Precisamos chamar seu nome seguido de parênteses.
//
// A chamada abaixo atualiza a página assim que
// o JavaScript é executado, após o carregamento do HTML.

atualizarTela();


// ======================================================
// RESUMO DOS CONCEITOS
// ======================================================
//
// function  → declara uma função.
// parâmetro → informação que a função recebe.
// return    → devolve o resultado de uma função.
// array     → armazena vários valores.
// if        → permite tomar decisões.
// for       → permite repetir instruções.
// DOM       → permite acessar e modificar o HTML.
//
// HTML       → estrutura da página.
// CSS        → aparência da página.
// JavaScript → lógica e comportamento da página.
//
// ======================================================