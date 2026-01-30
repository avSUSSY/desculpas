const botoes = document.querySelectorAll(".botao");
const audio = document.getElementById("audio");
const tempo = document.getElementById("tempo");

const pagina1 = document.getElementById("pagina1");
const pagina2 = document.getElementById("pagina2");

const btnContinuar = document.getElementById("continuar");
const btnVoltar = document.getElementById("voltar");

// formatar tempo
function formatar(segundos) {
  const min = Math.floor(segundos / 60);
  const sec = Math.floor(segundos % 60);
  return `${min}:${sec.toString().padStart(2, "0")}`;
}

// clicar nas imagens
botoes.forEach(botao => {
  botao.addEventListener("click", () => {
    audio.pause();                // para qualquer áudio anterior
    audio.src = botao.dataset.audio;
    audio.currentTime = 0;
    audio.volume = 0.4;
    audio.play();
  });
});

// quando carrega o áudio
audio.addEventListener("loadedmetadata", () => {
  tempo.textContent = `0:00 / ${formatar(audio.duration)}`;
});

// atualiza tempo
audio.addEventListener("timeupdate", () => {
  tempo.textContent = `${formatar(audio.currentTime)} / ${formatar(audio.duration)}`;
});

// botão continuar
btnContinuar.addEventListener("click", () => {
  audio.pause();
  audio.currentTime = 0;

  pagina1.style.display = "none";
  pagina2.style.display = "flex";
});

// botão voltar
btnVoltar.addEventListener("click", () => {
  audio.pause();
  audio.currentTime = 0;
  tempo.textContent = "0:00 / 0:00";

  pagina2.style.display = "none";
  pagina1.style.display = "flex"; // ⚠️ importante
});


const video = document.getElementById("video");
video.volume = 0.1; // valor entre 0.0 e 1.0