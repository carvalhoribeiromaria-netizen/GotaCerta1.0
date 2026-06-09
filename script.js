function calcularEconomia() {
  const area = Number(document.getElementById("area").value);
  const agua = Number(document.getElementById("agua").value);
  const vezes = Number(document.getElementById("vezes").value);
  const economia = Number(document.getElementById("economia").value);
  const resultado = document.getElementById("resultado");

  if (area <= 0 || agua <= 0 || vezes <= 0) {
    resultado.innerHTML = `
      <strong>Atenção:</strong> preencha todos os campos com valores maiores que zero.
    `;

    resultado.classList.add("erro");
    return;
  }

  resultado.classList.remove("erro");

  const consumoSemanal = area * agua * vezes;
  const consumoMensal = consumoSemanal * 4;

  const aguaPoupadaSemanal = consumoSemanal * (economia / 100);
  const aguaPoupadaMensal = consumoMensal * (economia / 100);

  const novoConsumoSemanal = consumoSemanal - aguaPoupadaSemanal;
  const novoConsumoMensal = consumoMensal - aguaPoupadaMensal;

  resultado.innerHTML = `
    <h3>Resultado da Estimativa</h3>

    <p>
      Consumo atual por semana:
      <strong>${consumoSemanal.toLocaleString("pt-BR")} litros</strong>
    </p>

    <p>
      Consumo atual por mês:
      <strong>${consumoMensal.toLocaleString("pt-BR")} litros</strong>
    </p>

    <p>
      Tipo de economia escolhida:
      <strong>${economia}%</strong>
    </p>

    <p>
      Água poupada por semana:
      <strong>${aguaPoupadaSemanal.toLocaleString("pt-BR")} litros</strong>
    </p>

    <p>
      Água poupada por mês:
      <strong>${aguaPoupadaMensal.toLocaleString("pt-BR")} litros</strong>
    </p>

    <p>
      Novo consumo semanal estimado:
      <strong>${novoConsumoSemanal.toLocaleString("pt-BR")} litros</strong>
    </p>

    <p>
      Novo consumo mensal estimado:
      <strong>${novoConsumoMensal.toLocaleString("pt-BR")} litros</strong>
    </p>
  `;
}
