# Emissor NFS-e Nacional — automação para advocacia

Preenche uma NFS-e no [Emissor Nacional](https://www.nfse.gov.br/EmissorNacional) (Pessoas → Serviço → Valores)
e **para na tela de revisão**. A automação nunca clica em "Emitir NFS-e": quem emite é você, no navegador aberto.

## Instalação (via Claude Code)
1. Clone o repositório e abra o Claude Code na pasta.
2. Peça: "instale as dependências do projeto" — equivale a:
   ```bash
   npm install
   npx playwright install chromium
   ```
   Requisito: Node.js 22+ (Windows, macOS ou Linux).
3. Crie `.env` na raiz (nunca versionado):
   ```
   LOGIN=<CNPJ ou CPF de acesso ao Emissor Nacional>
   PASS=<senha>
   ```
4. Na primeira emissão, a skill `emitir-nfse` faz o onboarding e grava seus padrões em `config/nfse-config.json`
   (pessoal, fora do git; o formato está em `config/nfse-config.example.json`).

## Uso
Com o Claude Code: "emitir nota para o CPF X, valor 1.500,00" — a skill `emitir-nfse` pergunta o que faltar.

Direto pelo terminal:
```bash
node scripts/nfse.mjs --cpf 000.000.000-00 --valor 1500,00 --data 02/12/2026 --descricao "Serviços advocatícios"
```
Opções: `--municipio "Cidade/UF"`, `--nbs`, `--codigo`, `--email`, `--telefone`, `--desconto`, `--complementar`,
`--aliquota`, `--headless`, `--slowmo 400`, `--dry-config` (só valida os dados).

Evidências de cada execução (screenshots e `resumo.json`) ficam em `runs/` (não versionado).

## Testes
```bash
npm test
```
