// Funções puras: parsing de argumentos, normalização e montagem do lançamento.

export function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const key = a.slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) out[key] = true;
    else { out[key] = next; i++; }
  }
  return out;
}

export const onlyDigits = (s) => String(s ?? '').replace(/\D/g, '');

// "1.500,00" | "1500,5" | "1500.00" | "1500" -> "150000" (dígitos em centavos p/ máscara monetária)
export function toCentsDigits(valor) {
  const s = String(valor).trim();
  if (!/^[\d.,]+$/.test(s)) throw new Error(`Valor inválido: ${valor}`);
  let inteiro = s, dec = '';
  const m = s.match(/^(.*)[.,](\d{1,2})$/);
  if (m) { inteiro = m[1]; dec = m[2]; }
  inteiro = inteiro.replace(/[.,]/g, '');
  const cents = BigInt(inteiro || '0') * 100n + BigInt((dec + '00').slice(0, 2));
  if (cents <= 0n) throw new Error(`Valor deve ser maior que zero: ${valor}`);
  return cents.toString();
}

export function todayBR(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}`;
}

export function validDateBR(s) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s ?? '');
  if (!m) return false;
  const d = new Date(+m[3], +m[2] - 1, +m[1]);
  return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1;
}

// Combina config (padrões do onboarding) com os dados do lançamento informados na CLI.
export function buildLancamento(args, config) {
  const doc = onlyDigits(args.cpf ?? args.cnpj ?? args.documento);
  const erros = [];
  if (![11, 14].includes(doc.length)) erros.push('CPF/CNPJ do tomador (--cpf) é obrigatório (11 ou 14 dígitos)');
  if (!args.valor) erros.push('Valor (--valor) é obrigatório');
  const data = args.data ?? todayBR();
  if (!validDateBR(data)) erros.push(`Data de competência inválida: ${data} (use dd/mm/aaaa)`);
  const descricao = args.descricao ?? config.servico.descricaoPadrao;
  if (!descricao) erros.push('Descrição do serviço (--descricao) é obrigatória pela configuração');
  if (erros.length) throw new Error(erros.join('\n'));

  return {
    dataCompetencia: data,
    tomador: {
      documento: doc,
      nome: args.nome ?? null,
      email: args.email ?? null,
      telefone: args.telefone ?? null,
    },
    servico: {
      municipio: args.municipio ?? config.servico.municipioPadrao,
      codigoTributacao: args.codigo ?? config.servico.codigoTributacao,
      nbs: args.nbs ?? config.servico.nbsPadrao,
      descricao,
      informacoesComplementares: args.complementar ?? config.servico.informacoesComplementaresPadrao ?? null,
    },
    valores: {
      valorCents: toCentsDigits(args.valor),
      descontoIncondicionadoCents: args.desconto ? toCentsDigits(args.desconto) : null,
      aliquotaSN: args.aliquota ?? config.valores.aliquotaSimplesNacional ?? null,
    },
  };
}
