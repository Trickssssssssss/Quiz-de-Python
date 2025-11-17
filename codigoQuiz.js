const botaoIniciarJogo = document.querySelector('.start-button');
const botaoProximaPergunta = document.querySelector('.next-button');
const botaoRecomecar = document.querySelector('.restart-button');
const containerPerguntas = document.querySelector('.questions-container');
const containerRespostas = document.querySelector('.answers-container');
const elementoPergunta = document.querySelector('.question');
const elementoFeedback = document.querySelector('.feedback');

let indicePerguntaAtual = 0;
let pontuacao = 0;


const perguntas = [
    {
        questao: "O que o comando print() faz em Python?",
        respostas: [
            { texto: "Lê dados do usuário", correto: false },
            { texto: "Imprime dados na tela", correto: true },
            { texto: "Cria uma variável", correto: false },
            { texto: "Encerra o programa", correto: false }
        ]
    },



    {
        questao: "Qual destas opções é usada para criar um comentário em Python?",
        respostas: [
            { texto: "// comentário", correto: false },
            { texto: "<!-- comentário -->", correto: false },
            { texto: "# comentário", correto: true },
            { texto: "/* comentário */", correto: false }
        ]
    },



    {
        questao: "Qual é o tipo de dado retornado pela função input() em Python?",
        respostas: [
            { texto: "int", correto: false },
            { texto: "str", correto: true },
            { texto: "float", correto: false },
            { texto: "bool", correto: false }
        ]
    },



    {
        questao: "Como se inicia a definição de uma função em Python?",
        respostas: [
            { texto: "function minhaFuncao():", correto: false },
            { texto: "def minhaFuncao():", correto: true },
            { texto: "fun minhaFuncao():", correto: false },
            { texto: "define minhaFuncao():", correto: false }
        ]
    },


    {
        questao: "Qual destas estruturas é usada para repetir um bloco de código enquanto uma condição for verdadeira?",
        respostas: [
            { texto: "if", correto: false },
            { texto: "for", correto: false },
            { texto: "while", correto: true },
            { texto: "switch", correto: false }
        ]
    },



    {
        questao: "Qual destas opções representa uma lista em Python?",
        respostas: [
            { texto: "{1, 2, 3}", correto: false },
            { texto: "(1, 2, 3)", correto: false },
            { texto: "[1, 2, 3]", correto: true },
            { texto: "<1, 2, 3>", correto: false }
        ]
    },



    {
        questao: "O operador ** em Python é usado para:",
        respostas: [
            { texto: "Multiplicar dois números", correto: false },
            { texto: "Fazer uma divisão inteira", correto: false },
            { texto: "Calcular a potência de um número", correto: true },
            { texto: "Fazer o resto da divisão", correto: false }
        ]
    },



    {
        questao: "O que o método .append() faz em uma lista?",
        respostas: [
            { texto: "Remove o último elemento", correto: false },
            { texto: "Adiciona um item ao final da lista", correto: true },
            { texto: "Ordena os elementos da lista", correto: false },
            { texto: "Limpa todos os itens da lista", correto: false }
        ]
    },



    {
        questao: "Qual destas estruturas é usada para verificar várias condições diferentes?",
        respostas: [
            { texto: "if / elif / else", correto: true },
            { texto: "while", correto: false },
            { texto: "switch", correto: false },
            { texto: "for", correto: false }
        ]
    },



    {
        questao: "O que acontece se você tentar acessar um índice inexistente de uma lista?",
        respostas: [
            { texto: "O Python ignora o erro", correto: false },
            { texto: "O programa imprime None", correto: false },
            { texto: "É gerado um erro do tipo IndexError", correto: true },
            { texto: "O Python cria automaticamente esse índice", correto: false }
        ]
    }
];


botaoIniciarJogo.addEventListener("click", iniciarJogo);
botaoProximaPergunta.addEventListener("click", proximaPergunta);
botaoRecomecar.addEventListener("click", iniciarJogo);

function iniciarJogo() {
    botaoIniciarJogo.style.display = "none";
    botaoRecomecar.style.display = "none";
    indicePerguntaAtual = 0;
    pontuacao = 0;
    containerPerguntas.style.display = "block";
    botaoProximaPergunta.style.display = "none";
    
    
    const displayPontuacao = document.getElementById('current-score');
    if (displayPontuacao) displayPontuacao.textContent = pontuacao;

    exibirPergunta();
}

function exibirPergunta() {
    const perguntaAtual = perguntas[indicePerguntaAtual];
    elementoPergunta.textContent = `Pergunta ${indicePerguntaAtual + 1} de ${perguntas.length}: ${perguntaAtual.questao}`;
    containerRespostas.innerHTML = "";
    elementoFeedback.textContent = "";
    elementoFeedback.className = "feedback";

    perguntaAtual.respostas.forEach(resposta => {
        const botao = document.createElement("button");
        botao.textContent = resposta.texto;
        botao.classList.add("answer-button");
        botao.dataset.correct = resposta.correto;
        botao.addEventListener("click", () => manipularResposta(botao, resposta.correto));
        containerRespostas.appendChild(botao);
    });
}

function manipularResposta(botaoSelecionado, estaCorreta) {
    const botoesResposta = containerRespostas.querySelectorAll('.answer-button');

    
    botoesResposta.forEach(botao => {
        botao.disabled = true;
        if (botao.dataset.correct === "true") {
            botao.classList.add("correct-style");
        }
    });

    
    if (estaCorreta) {
        pontuacao++;
        elementoFeedback.textContent = "Você acertou!";
        elementoFeedback.classList.add("correct");
    } else {
        elementoFeedback.textContent = "Você errou.";
        elementoFeedback.classList.add("incorrect");
        botaoSelecionado.classList.add("incorrect-style");
    }

    
    const displayPontuacao = document.getElementById('current-score');
    if (displayPontuacao) displayPontuacao.textContent = pontuacao; 

    botaoProximaPergunta.style.display = "inline-block";
}

function proximaPergunta() {
    indicePerguntaAtual++;
    if (indicePerguntaAtual < perguntas.length) {
        exibirPergunta();
    } else {
        mostrarMensagemFinal();
    }
}

function mostrarMensagemFinal() {
    elementoPergunta.textContent = `Fim do Quiz! Você fez ${pontuacao} ponto(s) de ${perguntas.length}.`;
    containerRespostas.innerHTML = "";
    elementoFeedback.className = "feedback";

    if (pontuacao < 5) {
        elementoFeedback.textContent = "Você consegue, tente outra vez!";
    } else if (pontuacao <= 7) {
        elementoFeedback.textContent = "Ótimo, mas dá pra melhorar!";
    } else {
        elementoFeedback.textContent = "Parabéns, o verdadeiro rei do Python!";
    }

    
    let gabaritoHTML = '<div class="gabarito-final"><h2> Gabarito </h2><ul>';
    perguntas.forEach((q, index) => {
        const respostaCerta = q.respostas.find(a => a.correto).texto;
        gabaritoHTML += `<li><strong>P. ${index + 1}. ${q.questao}</strong><br> Resposta Correta: ${respostaCerta}</li>`;
    });
    gabaritoHTML += '</ul></div>';
    containerRespostas.innerHTML = gabaritoHTML;

    botaoProximaPergunta.style.display = "none";
    botaoRecomecar.style.display = "inline-block";
}