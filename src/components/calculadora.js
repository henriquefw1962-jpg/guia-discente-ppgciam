// Formulário da calculadora de prazos (igual nos dois guias). As regras de cálculo vêm de src/content/niveis/*.js.
export const calculadoraHtml = `<form class="calc" id="formCalc" novalidate>
      <div class="campos">
        <div>
          <label for="cMat">Data da primeira matrícula <span aria-hidden="true">*</span></label>
          <input id="cMat" type="date" required>
        </div>
        <div>
          <label for="cLic">Licença-maternidade (meses)</label>
          <input id="cLic" type="number" min="0" max="24" step="1" value="0" inputmode="numeric">
          <small>Some só se você tiver licença registrada.</small>
        </div>
        <div>
          <label for="cPro">Prorrogação da defesa concedida (meses)</label>
          <input id="cPro" type="number" min="0" max="24" step="1" value="0" inputmode="numeric">
          <small>Some só se o Colegiado já tiver concedido.</small>
        </div>
        <div>
          <label for="cDtQ">Data pretendida da qualificação (opcional)</label>
          <input id="cDtQ" type="date">
        </div>
        <div>
          <label for="cDtD">Data pretendida da defesa (opcional)</label>
          <input id="cDtD" type="date">
        </div>
      </div>
      <button type="submit">Calcular</button>
    </form>
    <div id="resultado" aria-live="polite"></div>`;
