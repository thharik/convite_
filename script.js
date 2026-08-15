const telaConvite = document.getElementById("telaConvite");
const telaData = document.getElementById("telaData");
const telaFinal = document.getElementById("telaFinal");

const btnSim = document.getElementById("btnSim");
const btnNao = document.getElementById("btnNao");
const btnConfirmar = document.getElementById("btnConfirmar");
const btnVoltar = document.getElementById("btnVoltar");
const btnRecomecar = document.getElementById("btnRecomecar");
const btnCompartilhar = document.getElementById("btnCompartilhar");
const buttonsArea = document.getElementById("buttonsArea");

const inputData = document.getElementById("dataEncontro");
const mensagemFinal = document.getElementById("mensagemFinal");

let respostaParaCompartilhar = "";

function mostrarTela(tela) {
  [telaConvite, telaData, telaFinal].forEach(secao => {
    secao.classList.remove("active");
  });
  tela.classList.add("active");
}

// Impede escolher uma data anterior ao dia atual.
const hoje = new Date();
const hojeLocal = new Date(
  hoje.getTime() - hoje.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

inputData.min = hojeLocal;

// Botão "Não" foge ao tentar chegar perto dele.
function fugirDoNao() {
  const area = buttonsArea.getBoundingClientRect();
  const botao = btnNao.getBoundingClientRect();

  const margem = 8;
  const maxX = Math.max(margem, area.width - botao.width - margem);
  const maxY = Math.max(margem, area.height - botao.height - margem);

  const x = Math.random() * (maxX - margem) + margem;
  const y = Math.random() * (maxY - margem) + margem;

  btnNao.style.left = `${x}px`;
  btnNao.style.top = `${y}px`;
  btnNao.style.transform = "translate(0, 0)";
}

btnNao.addEventListener("mouseenter", fugirDoNao);
btnNao.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  fugirDoNao();
});
btnNao.addEventListener("click", (event) => {
  event.preventDefault();
  fugirDoNao();
});

btnSim.addEventListener("click", () => {
  mostrarTela(telaData);
});

btnVoltar.addEventListener("click", () => {
  mostrarTela(telaConvite);
});

btnConfirmar.addEventListener("click", () => {
  if (!inputData.value) {
    inputData.focus();
    inputData.setCustomValidity("Escolhe um dia pra gente 💗");
    inputData.reportValidity();
    return;
  }

  inputData.setCustomValidity("");

  const [ano, mes, dia] = inputData.value.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia);

  const dataFormatada = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long"
  }).format(data);

  mensagemFinal.textContent =
    `Fechado! Nosso encontro fica para ${dataFormatada}. 💗`;

  respostaParaCompartilhar =
    `Eu topo sair com você! 💗 Escolhi ${dataFormatada} para o nosso encontro.`;

  mostrarTela(telaFinal);
});

btnRecomecar.addEventListener("click", () => {
  inputData.value = "";
  mostrarTela(telaConvite);
});


btnCompartilhar.addEventListener("click", async () => {
  if (!respostaParaCompartilhar) return;

  if (navigator.share) {
    try {
      await navigator.share({
        title: "Minha resposta 💗",
        text: respostaParaCompartilhar
      });
      return;
    } catch (erro) {
      // Se ela cancelar o compartilhamento, não fazemos nada.
      if (erro.name === "AbortError") return;
    }
  }

  try {
    await navigator.clipboard.writeText(respostaParaCompartilhar);
    btnCompartilhar.textContent = "Resposta copiada! 💗";
    setTimeout(() => {
      btnCompartilhar.textContent = "Enviar minha resposta 💌";
    }, 2200);
  } catch {
    alert(respostaParaCompartilhar);
  }
});
