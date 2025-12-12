// js/quiz.js - Quiz com tela inicial, seleção manual, botões Próxima/Voltar e Reiniciar no final.

document.addEventListener("DOMContentLoaded", () => {
  /* =======================
     BANCO DE PERGUNTAS
     ======================= */
  const perguntas = [
    { pergunta: "O que é áudio digital?", opcoes: ["Som convertido em números.", "Som analógico bruto.", "Um tipo de imagem.", "Vídeo com baixa qualidade."], resposta: 0 },
    { pergunta: "O que significa taxa de amostragem?", opcoes: ["Quantidade de bits por pixel.", "Número de amostras de áudio por segundo.", "Tamanho de um arquivo de vídeo.", "Velocidade de reprodução."], resposta: 1 },
    { pergunta: "Qual formato representa instruções musicais e não áudio real?", opcoes: ["MP3","WAV","MID / MIDI","OGG"], resposta: 2 },
    { pergunta: "Um arquivo MIDI contém:", opcoes: ["Gravação de voz humana.","Instruções de notas e instrumentos.","Vídeo comprimido.","Som 3D espacial."], resposta: 1 },
    { pergunta: "O que é uma imagem matricial?", opcoes: ["Imagem formada por vetores.","Imagem composta por pixels.","Imagem animada.","Modelo 3D."], resposta: 1 },
    { pergunta: "Qual é uma vantagem da imagem vetorial?", opcoes: ["Maior nitidez ao ampliar.","Sempre tem cores melhores.","É mais leve que qualquer outra imagem.","Não precisa de software para abrir."], resposta: 0 },
    { pergunta: "O que caracteriza um vídeo digital?", opcoes: ["Sequência de imagens estáticas.","Sequência de quadros exibidos rapidamente.","Imagem vetorial estática.","Arquivo que contém apenas áudio."], resposta: 1 },
    { pergunta: "O que é frame rate?", opcoes: ["Quantidade de vídeos por minuto.","Número de cores por quadro.","Quantidade de quadros por segundo.","Velocidade da música."], resposta: 2 },
    { pergunta: "Animação pode ser criada por:", opcoes: ["Gravação de áudio.","Modelagem 3D e quadros sequenciais.","Somente pintura manual.","Compressão de vídeo."], resposta: 1 },
    { pergunta: "Qual mídia abaixo NÃO faz parte do trabalho?", opcoes: ["Imagem vetorial.","Áudio digital.","Vídeo digital.","Modelos 3D interativos."], resposta: 3 },
    { pergunta: "O que é bitrate?", opcoes: ["Velocidade de internet.","Quantidade de dados por segundo em um áudio ou vídeo.","Tamanho de um quadro de animação.","Quantidade de cores por pixel."], resposta: 1 },
    { pergunta: "O que animações quadro a quadro utilizam para criar movimento?", opcoes: ["Som digital.","Sequência de imagens levemente diferentes.","Som MIDI.","Textos vetoriais."], resposta: 1 },
    { pergunta: "Qual desses é um formato de vídeo?", opcoes: ["PNG","MP4","WAV","SVG"], resposta: 1 },
    { pergunta: "Qual dos itens abaixo é uma característica de áudio digital?", opcoes: ["Não pode ser editado.","Possui ruído analógico nativo.","É representado por amostras numéricas.","Só funciona em MIDI."], resposta: 2 },
    { pergunta: "Qual das alternativas é um exemplo de imagem vetorial?", opcoes: ["Foto JPEG.","Arte feita no Illustrator (SVG).","Vídeo MP4.","Printscreen do computador."], resposta: 1 }
  ];

  /* =======================
     VARIÁVEIS E ELEMENTOS
     ======================= */
  let perguntasSelecionadas = [];
  let perguntaAtual = 0;
  let respostasUsuario = [];

  const perguntaEl = document.getElementById("pergunta");
  const opcoesEl = document.getElementById("opcoes");
  const proximaBtn = document.getElementById("proxima");
  const voltarBtn = document.getElementById("voltar");
  const reiniciarBtn = document.getElementById("reiniciar");
  const resultadoEl = document.getElementById("resultado");

  const iniciarBtn = document.getElementById("iniciar");
  const quizIntro = document.querySelector(".quiz-intro");
  const quizContainer = document.querySelector(".quiz-container");
  const audioAcerto = new Audio("audio/win.mp3");
  const audioErro = new Audio("audio/lose.mp3");
  audioAcerto.preload = "auto";
  audioErro.preload = "auto";

  if (!perguntaEl || !opcoesEl || !proximaBtn || !voltarBtn || !reiniciarBtn || !resultadoEl || !iniciarBtn || !quizIntro || !quizContainer) {
    console.error("Alguns elementos do quiz não foram encontrados no DOM.");
    return;
  }

  /* =======================
     FUNÇÕES PRINCIPAIS
     ======================= */
  function sortearPerguntas() {
    const sorteadas = [];
    const usadas = new Set();
    while (sorteadas.length < 5) {
      const idx = Math.floor(Math.random() * perguntas.length);
      if (!usadas.has(idx)) {
        usadas.add(idx);
        sorteadas.push(perguntas[idx]);
      }
    }
    return sorteadas;
  }

  function iniciarQuiz() {
    perguntasSelecionadas = sortearPerguntas();
    perguntaAtual = 0;
    respostasUsuario = Array(perguntasSelecionadas.length).fill(null);

    reiniciarBtn.style.display = "none";
    resultadoEl.innerHTML = "";
    voltarBtn.style.display = "none";
    proximaBtn.style.display = "inline-block";
    proximaBtn.disabled = true;

    mostrarPergunta();
  }

  function mostrarPergunta() {
    const q = perguntasSelecionadas[perguntaAtual];

    perguntaEl.textContent = `Pergunta ${perguntaAtual + 1} de ${perguntasSelecionadas.length}: ${q.pergunta}`;

    opcoesEl.innerHTML = "";
    const respostaAtual = respostasUsuario[perguntaAtual];

    q.opcoes.forEach((texto, idx) => {
      const btn = document.createElement("button");
      btn.className = "opcao-btn";
      btn.type = "button";
      btn.textContent = texto;
      btn.dataset.idx = idx;

      btn.addEventListener("click", () => selecionarOpcao(idx));

      if (respostaAtual === idx) {
        btn.classList.add("opcao-selecionada");
        btn.classList.add(idx === q.resposta ? "opcao-certa" : "opcao-errada");
        btn.disabled = true;
        btn.classList.add("opcao-bloqueada");
      } else if (respostaAtual !== null) {
        btn.disabled = true;
        btn.classList.add("opcao-bloqueada");
      }

      opcoesEl.appendChild(btn);
    });

    atualizarControles();
  }

  function selecionarOpcao(idx) {
    if (respostasUsuario[perguntaAtual] !== null) return;

    const q = perguntasSelecionadas[perguntaAtual];
    respostasUsuario[perguntaAtual] = idx;

    const buttons = opcoesEl.querySelectorAll(".opcao-btn");
    buttons.forEach(btn => {
      btn.classList.remove("opcao-selecionada", "opcao-certa", "opcao-errada");
    });

    const selecionado = [...buttons].find(btn => Number(btn.dataset.idx) === idx);
    if (selecionado) {
      const acertou = idx === q.resposta;
      selecionado.classList.add("opcao-selecionada");
      selecionado.classList.add(acertou ? "opcao-certa" : "opcao-errada");
      reproduzirFeedback(acertou);
    }

    bloquearOpcoes();
    proximaBtn.disabled = false;
  }

  function atualizarControles() {
    const isFirst = perguntaAtual === 0;
    const isLast = perguntaAtual === perguntasSelecionadas.length - 1;
    const answered = respostasUsuario[perguntaAtual] !== null;

    voltarBtn.style.display = isFirst ? "none" : "inline-block";
    proximaBtn.disabled = !answered;
    proximaBtn.textContent = isLast ? "Finalizar" : "Próxima Pergunta";
  }

  function acaoProxima() {
    if (respostasUsuario[perguntaAtual] === null) {
      alert("Selecione uma opção antes de avançar.");
      return;
    }
    if (perguntaAtual < perguntasSelecionadas.length - 1) {
      perguntaAtual++;
      mostrarPergunta();
    } else {
      finalizarQuiz();
    }
  }

  function acaoVoltar() {
    if (perguntaAtual > 0) {
      perguntaAtual--;
      mostrarPergunta();
    }
  }

  function gerarRelatorioFinal() {
    let html = "<h3>Resumo das suas respostas:</h3>";

    perguntasSelecionadas.forEach((q, i) => {
      const correta = q.resposta;
      const marcada = respostasUsuario[i];
      const acertou = correta === marcada;

      html += `
        <div style="
          margin-bottom:15px;
          padding:12px;
          border-radius:8px;
          background:${acertou ? '#e6ffed' : '#ffe6e6'};
        ">
          <p><strong>${i + 1}. ${q.pergunta}</strong></p>
          <p><strong>Sua resposta:</strong> ${q.opcoes[marcada] || "Não respondida"}</p>
          <p><strong>Resposta correta:</strong> ${q.opcoes[correta]}</p>
        </div>
      `;
    });

    return html;
  }

  function finalizarQuiz() {
    let acertos = 0;
    perguntasSelecionadas.forEach((q, i) => {
      if (respostasUsuario[i] === q.resposta) acertos++;
    });

    const total = perguntasSelecionadas.length;
    const pct = Math.round((acertos / total) * 100);

    perguntaEl.textContent = "Quiz Finalizado!";
    opcoesEl.innerHTML = "";
    voltarBtn.style.display = "none";
    proximaBtn.style.display = "none";

    resultadoEl.innerHTML =
      `<p><strong>Você acertou ${acertos} de ${total} perguntas. (${pct}%)</strong></p>` +
      gerarRelatorioFinal();

    reiniciarBtn.style.display = "inline-block";
  }

  function reiniciarQuiz() {
    iniciarQuiz();
  }

  function bloquearOpcoes() {
    const buttons = opcoesEl.querySelectorAll(".opcao-btn");
    buttons.forEach(btn => {
      btn.disabled = true;
      btn.classList.add("opcao-bloqueada");
    });
  }

  function reproduzirFeedback(acertou) {
    audioAcerto.pause();
    audioErro.pause();
    audioAcerto.currentTime = 0;
    audioErro.currentTime = 0;

    const audio = acertou ? audioAcerto : audioErro;
    audio.play().catch(() => {});
  }

  /* =======================
     EVENTOS
     ======================= */
  proximaBtn.addEventListener("click", acaoProxima);
  voltarBtn.addEventListener("click", acaoVoltar);
  reiniciarBtn.addEventListener("click", reiniciarQuiz);

  // Iniciar apenas ao clicar no botão
  iniciarBtn.addEventListener("click", () => {
    quizIntro.style.display = "none";
    quizContainer.classList.remove("hidden");
    iniciarQuiz();
  });
});
