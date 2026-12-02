// Automação do Emissor Nacional NFS-e (www.nfse.gov.br/EmissorNacional).
// IMPORTANTE: este módulo NUNCA clica em "Emitir NFS-e" (#btnProsseguir). Ele para na Tela 4 (revisão).

const BASE = 'https://www.nfse.gov.br/EmissorNacional';

export class PortalError extends Error {}

// Radios/checkbox do portal são inputs escondidos; o clique precisa ir no <label> pai.
async function radio(p, name, value) {
  const label = p.locator('label', { has: p.locator(`input[name="${name}"][value="${value}"]`) }).first();
  await label.click();
}

// Selects com plugin "chosen" (escondidos): seta via jQuery e dispara change.
async function chosen(p, sel, value) {
  const text = await p.evaluate(([s, v]) => {
    const $ = window.jQuery;
    $(s).val(v).trigger('chosen:updated').trigger('change');
    return $(s).find('option:selected').text().trim();
  }, [sel, value]);
  if (!text || text === 'Selecione...') throw new PortalError(`Opção "${value}" não encontrada em ${sel}`);
  return text;
}

// Selects com plugin "select2" + busca AJAX (container renderiza com ~22px, por isso abre via API).
async function select2(p, id, search, pick) {
  await p.evaluate((i) => window.jQuery('#' + i).select2('open'), id);
  await p.locator('.select2-container--open .select2-search__field').pressSequentially(search, { delay: 60 });
  const opt = p.locator(`#select2-${id}-results li.select2-results__option`, { hasText: pick ?? search }).first();
  await opt.waitFor({ timeout: 20000 });
  await opt.click();
  await settle(p);
  return p.$eval(`#${id}`, (e) => e.options[e.selectedIndex]?.text?.trim());
}

async function settle(p, ms = 800) {
  await p.waitForLoadState('networkidle').catch(() => {});
  await p.waitForTimeout(ms);
}

async function modalText(p) {
  return p.$$eval('.jconfirm-box', (els) => els.map((e) => e.innerText.trim()).filter(Boolean));
}

async function pageErrors(p) {
  return p.$$eval('.field-validation-error, .validation-summary-errors li',
    (els) => els.map((e) => e.innerText.trim()).filter(Boolean));
}

async function failIfModal(p, etapa) {
  const m = await modalText(p);
  if (m.length) throw new PortalError(`[${etapa}] Mensagem do portal: ${m.join(' | ').replace(/\s*FECHAR\s*$/i, '')}`);
}

async function avancar(p, etapa, urlRegex) {
  await p.locator('button[type=submit]', { hasText: 'Avançar' }).first().click();
  try {
    await p.waitForURL(urlRegex, { timeout: 30000 });
  } catch {
    await failIfModal(p, etapa);
    const errs = await pageErrors(p);
    throw new PortalError(`[${etapa}] Não avançou. Erros: ${errs.join(' | ') || '(nenhum visível — veja o screenshot)'}`);
  }
  await settle(p, 1000);
}

export async function login(p, { login, senha }) {
  await p.goto(`${BASE}/Login`);
  await p.fill('#Inscricao', login);
  await p.fill('#Senha', senha);
  await p.click('button[type=submit]');
  try {
    await p.waitForURL(/Dashboard/, { timeout: 30000 });
  } catch {
    const errs = await pageErrors(p);
    throw new PortalError(`Falha no login. ${errs.join(' | ')}`);
  }
}

// Tela 1 — Pessoas
export async function telaPessoas(p, lanc, config) {
  await p.goto(`${BASE}/DPS/Pessoas`);
  await settle(p);
  await radio(p, 'PreencherInfoIBSCBS', config.geral.preencherIBSCBS ? '1' : '0');
  await settle(p);

  await p.fill('#DataCompetencia', lanc.dataCompetencia);
  await p.keyboard.press('Tab');
  await settle(p, 1200);
  await failIfModal(p, 'Data de competência');

  const tipoEmitente = { prestador: '1', tomador: '2', intermediario: '3' }[config.geral.categoriaEmitente] ?? '1';
  await radio(p, 'TipoEmitente', tipoEmitente);
  await chosen(p, '#SimplesNacional_RegimeApuracaoTributosSN', config.geral.regimeApuracaoSN);

  // Compras governamentais só habilita com IBS/CBS = Sim.
  const compraGov = p.locator('input[name=EhCompraGovernamental][value="0"]');
  if (await compraGov.count() && await compraGov.isEnabled()) {
    await radio(p, 'EhCompraGovernamental', config.geral.comprasGovernamentais ? '1' : '0');
  }

  await radio(p, 'Tomador.LocalDomicilio', '1'); // Brasil
  await settle(p, 300);
  await p.fill('#Tomador_Inscricao', lanc.tomador.documento);
  await p.click('#btn_Tomador_Inscricao_pesquisar');
  await settle(p, 1500);
  await failIfModal(p, 'Tomador');

  const nomePortal = (await p.inputValue('#Tomador_Nome')).trim();
  if (!nomePortal) {
    if (!lanc.tomador.nome) throw new PortalError('[Tomador] Portal não retornou o nome; informe --nome');
    await p.fill('#Tomador_Nome', lanc.tomador.nome);
  }
  if (lanc.tomador.telefone) await p.fill('#Tomador_Telefone', lanc.tomador.telefone);
  if (lanc.tomador.email) await p.fill('#Tomador_Email', lanc.tomador.email);

  // Mesmo já marcado, o prompt pede selecionar explicitamente "Intermediário não informado".
  await radio(p, 'Intermediario.LocalDomicilio', '0');

  const resumo = {
    prestador: await p.inputValue('#Prestador_Nome'),
    cnpjPrestador: await p.inputValue('#Prestador_Inscricao'),
    municipioPrestador: await p.$eval('#Prestador_EnderecoNacional_CodigoMunicipio', (e) => e.options[e.selectedIndex]?.text),
    opcaoSN: await p.inputValue('#txtOpcaoSN'),
    tomadorNome: (await p.inputValue('#Tomador_Nome')).trim(),
  };
  await avancar(p, 'Pessoas', /DPS\/Servico/);
  return resumo;
}

// Tela 2 — Serviço
export async function telaServico(p, lanc) {
  const [cidade] = lanc.servico.municipio.split('/');
  const municipio = await select2(p, 'LocalPrestacao_CodigoMunicipioPrestacao', cidade, lanc.servico.municipio);
  const codigo = await select2(p, 'ServicoPrestado_CodigoTributacaoNacional', lanc.servico.codigoTributacao, lanc.servico.codigoTributacao);

  await radio(p, 'ServicoPrestado.HaExportacaoImunidadeNaoIncidencia', '0');
  await settle(p);
  const incidencia = await p.inputValue('#MunicipioIncidencia_Nome');

  const nbs = await chosen(p, '#ServicoPrestado_CodigoNBS', lanc.servico.nbs);
  await p.fill('#ServicoPrestado_Descricao', lanc.servico.descricao);
  if (lanc.servico.informacoesComplementares) {
    await p.fill('#Complemento_InformacoesComplementares', lanc.servico.informacoesComplementares);
  }

  await avancar(p, 'Serviço', /DPS\/Tributacao/);
  return { municipio, codigo, incidencia, nbs };
}

async function typeMoney(p, sel, cents) {
  await p.fill(sel, '');
  await p.click(sel);
  await p.keyboard.type(cents, { delay: 40 });
  await p.keyboard.press('Tab');
  await settle(p, 600);
  return p.inputValue(sel);
}

// Tela 3 — Valores
export async function telaValores(p, lanc, config) {
  const valor = await typeMoney(p, '#Valores_ValorServico', lanc.valores.valorCents);
  let desconto = null;
  if (lanc.valores.descontoIncondicionadoCents) {
    desconto = await typeMoney(p, '#Valores_ValorDescontoIncondicionado', lanc.valores.descontoIncondicionadoCents);
  }
  await radio(p, 'ISSQN.HaRetencao', config.valores.retencaoISSQN ? '1' : '0');
  await settle(p);

  await radio(p, 'ValorTributos.TipoValorTributos', '4'); // Informar alíquota do Simples Nacional
  await settle(p, 300);
  if (lanc.valores.aliquotaSN) {
    const atual = await p.inputValue('#ValorTributos_AliquotaSN');
    if (atual !== lanc.valores.aliquotaSN) {
      await p.fill('#ValorTributos_AliquotaSN', '');
      await p.click('#ValorTributos_AliquotaSN');
      await p.keyboard.type(lanc.valores.aliquotaSN.replace(/\D/g, ''), { delay: 40 });
      await p.keyboard.press('Tab');
    }
  }
  const aliquotaSN = await p.inputValue('#ValorTributos_AliquotaSN');
  await avancar(p, 'Valores', /DPS\/EmitirNFSe/);
  return { valor, desconto, aliquotaSN };
}

// Tela 4 — Revisão. Só lê; NÃO emite.
export async function telaRevisao(p) {
  const temBotaoEmitir = (await p.locator('#btnProsseguir').count()) > 0;
  const texto = await p.innerText('body');
  const ini = texto.indexOf('PESSOAS');
  const fim = texto.lastIndexOf('Voltar');
  return { temBotaoEmitir, revisao: texto.slice(ini >= 0 ? ini : 0, fim > ini ? fim : undefined).trim() };
}
