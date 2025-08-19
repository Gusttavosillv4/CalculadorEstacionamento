// Tabela oficial do paquímetro
const TARIFAS = [
  { valor: 1.00, minutos: 30 },
  { valor: 1.75, minutos: 60 },
  { valor: 3.00, minutos: 120, max: true }
];

// Converte string "1,75" -> 1.75
function parseValorBRL(str) {
  if (typeof str !== 'string') return NaN;
  const limpo = str.trim()
    .replace(/\s/g, '')
    .replace(/^R\$\s*/i, '')
    .replace(/\./g, '')   // remove separador de milhar
    .replace(',', '.');   // vírgula decimal -> ponto
  return Number(limpo);
}

// Retorna {minutos, mensagem} ou erro
function calcularTempoPorValor(inputValor) {
  const valor = typeof inputValor === 'number' ? inputValor : parseValorBRL(inputValor);

  if (!isFinite(valor) || valor <= 0) {
    return { erro: 'Informe um valor válido em reais (ex.: 1,00 | 1,75 | 3,00).' };
  }

  if (valor > 3.00) {
    const max = TARIFAS.find(t => t.max);
    return {
      minutos: max.minutos,
      mensagem: 'Valor acima do permitido. Tempo ajustado ao máximo (120 minutos).'
    };
  }

  const encontrado = TARIFAS.find(t => Math.abs(t.valor - valor) < 0.001);
  if (!encontrado) {
    return { erro: 'Valor não disponível. Utilize R$ 1,00, R$ 1,75 ou R$ 3,00.' };
  }

  return { minutos: encontrado.minutos };
}

// Eventos
const entrada = document.querySelector('#valor');
const saida   = document.querySelector('#resultado');
const botao   = document.querySelector('#btnCalcular');

botao.addEventListener('click', () => {
  const res = calcularTempoPorValor(entrada.value);
  if (res.erro) {
    saida.textContent = res.erro;
    saida.className = 'erro';
  } else {
    saida.textContent = `Tempo: ${res.minutos} minutos${res.mensagem ? ' — ' + res.mensagem : ''}`;
    saida.className = 'ok';
  }
});


