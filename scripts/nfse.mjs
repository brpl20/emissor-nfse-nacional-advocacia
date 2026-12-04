#!/usr/bin/env node
// Preenche uma NFS-e no Emissor Nacional até a Tela 4 (revisão) e PARA.
// Nunca clica em "Emitir NFS-e": a emissão é feita manualmente por você no navegador aberto.
//
// Uso:
//   node scripts/nfse.mjs --cpf 000.000.000-00 --valor 1500,00 [--data 01/12/2026]
//     [--nome "Fulano"] [--email x@y] [--telefone 45999999999]
//     [--municipio "Cascavel/PR"] [--codigo 17.14.01] [--nbs 113012000]
//     [--descricao "Serviços advocatícios"] [--complementar "..."]
//     [--desconto 100,00] [--aliquota 9,00]
//     [--headless] [--slowmo 250] [--dry-config]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { parseArgs, buildLancamento } from './lib/args.mjs';
import { login, telaPessoas, telaServico, telaValores, telaRevisao } from './lib/portal.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function loadEnv() {
  const txt = fs.readFileSync(path.join(ROOT, '.env'), 'utf8');
  const env = {};
  for (const line of txt.split('\n')) {
    const i = line.indexOf('=');
    if (i > 0) env[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
  }
  if (!env.LOGIN || !env.PASS) throw new Error('.env precisa de LOGIN e PASS');
  return { login: env.LOGIN, senha: env.PASS };
}

const args = parseArgs(process.argv.slice(2));
const configPath = path.join(ROOT, 'config/nfse-config.json');
if (!fs.existsSync(configPath)) {
  console.error('config/nfse-config.json não existe. Faça o onboarding da skill emitir-nfse (modelo: config/nfse-config.example.json).');
  process.exit(2);
}
const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
let lanc;
try {
  lanc = buildLancamento(args, config);
} catch (e) {
  console.error(`Dados do lançamento incompletos:\n${e.message}`);
  process.exit(2);
}
if (args['dry-config']) { console.log(JSON.stringify(lanc, null, 2)); process.exit(0); }

const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const runDir = path.join(ROOT, 'runs', stamp);
fs.mkdirSync(runDir, { recursive: true });
const log = (m) => console.log(`[${new Date().toLocaleTimeString('pt-BR')}] ${m}`);

const headless = !!args.headless;
const browser = await chromium.launch({ headless, slowMo: Number(args.slowmo ?? (headless ? 0 : 150)) });
const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
const shot = (n) => page.screenshot({ path: path.join(runDir, `${n}.png`), fullPage: true }).catch(() => {});
const resumo = { lancamento: lanc, etapas: {} };
let ok = false;

try {
  log('Login…');
  await login(page, loadEnv());
  log('Tela 1 — Pessoas');
  resumo.etapas.pessoas = await telaPessoas(page, lanc, config);
  await shot('1-pessoas-ok');
  log('Tela 2 — Serviço');
  resumo.etapas.servico = await telaServico(page, lanc);
  await shot('2-servico-ok');
  log('Tela 3 — Valores');
  resumo.etapas.valores = await telaValores(page, lanc, config);
  log('Tela 4 — Revisão (NÃO será emitida)');
  resumo.etapas.revisao = await telaRevisao(page);
  await shot('4-revisao');
  ok = true;
} catch (e) {
  resumo.erro = e.message;
  await shot('erro');
  console.error(`\nERRO: ${e.message}`);
} finally {
  fs.writeFileSync(path.join(runDir, 'resumo.json'), JSON.stringify(resumo, null, 2));
}

if (ok) {
  console.log('\n================ REVISÃO (Tela 4) ================');
  console.log(resumo.etapas.revisao.revisao);
  console.log('==================================================');
  console.log('A NFS-e NÃO foi emitida. Confira no navegador; se estiver correta, clique você mesmo em "Emitir NFS-e".');
}
console.log(`Evidências: ${runDir}`);

if (headless) {
  await browser.close();
} else {
  log('Navegador aberto. Feche a janela quando terminar.');
  await new Promise((r) => browser.on('disconnected', r));
}
process.exit(ok ? 0 : 1);
