document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "clima") {
    e.preventDefault();
    mostrarClima();
  }
});

async function mostrarClima() {
  const container = document.querySelector("#col2");
  container.innerHTML = "<p>⏳ Carregando dados do clima...</p>";

  try {
    const resposta = await fetch(
      "https://api.openweathermap.org/data/3.0/onecall?lat=33.44&lon=-94.04&units=metric&lang=pt_br&appid=2b339ceb0a61be6ab7f508b2162b30ae"
    );

    console.log("Status da resposta:", resposta.status);

    if (!resposta.ok) {
      container.innerHTML = `<p style="color:red;">Erro na requisição: ${resposta.status} ${resposta.statusText}</p>`;
      console.error("Erro na requisição:", resposta.status, resposta.statusText);
      return;
    }

    const dados = await resposta.json();
    console.log("Dados retornados pela API:", dados);

    montarCardClima(dados);
  } catch (error) {
    container.innerHTML = `<p style="color:red;">Erro ao buscar clima: ${error.message}</p>`;
    console.error("Erro ao buscar clima:", error);
  }
}

// Monta o card com os dados do clima
function montarCardClima(dados_clima) {
  const container = document.querySelector("#col2");
  container.innerHTML = ""; // Limpa o conteúdo anterior

  const card = document.createElement("div");
  card.className = "card";

  const titulo = document.createElement("h3");
  titulo.textContent = "Clima Atual";

  const temperatura = document.createElement("p");
  temperatura.textContent = `🌡️ Temperatura: ${Math.round(dados_clima.current.temp)}°C`;

  const sensacao = document.createElement("p");
  sensacao.textContent = `🤔 Sensação térmica: ${Math.round(dados_clima.current.feels_like)}°C`;

  const descricao = document.createElement("p");
  descricao.textContent = `☁️ Condição: ${dados_clima.current.weather[0].description}`;

  const umidade = document.createElement("p");
  umidade.textContent = `💧 Umidade: ${dados_clima.current.humidity}%`;

  const vento = document.createElement("p");
  vento.textContent = `💨 Vento: ${dados_clima.current.wind_speed.toFixed(1)} m/s
