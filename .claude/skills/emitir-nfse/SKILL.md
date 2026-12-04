---
name: emitir-nfse
description: Prepara a emissão de NFS-e (advocacia) no Emissor Nacional (nfse.gov.br). Faz o onboarding de padrões, coleta os dados do tomador e valor, e preenche o portal até a tela de revisão SEM emitir. Use quando o usuário pedir para emitir/gerar/lançar nota fiscal de serviço, NFS-e ou NFSe.
---

# Emitir NFS-e (Emissor Nacional) — até a revisão

Projeto: `/Users/brpl/code/automacao_emissao_notas_fiscais_novo_portal_receita_nfe`
Regras de negócio de origem: `agents/racional-prompt-inicial/prompt-html.md` e demais racionais em `agents/`.

## Regra de ouro
- A automação **nunca clica em "Emitir NFS-e"**. Ela para na Tela 4 (revisão) e deixa o navegador aberto.
  Quem emite é o usuário, clicando no botão depois de conferir.
- Nunca imprima, copie ou registre o conteúdo de `.env` (LOGIN = CNPJ do escritório, PASS).
- Impressão/download da nota ainda **não** faz parte da skill (o usuário vai pedir depois).

## 1. Onboarding (só se `config/nfse-config.json` não existir, ou se o usuário pedir para reconfigurar)
Pergunte com AskUserQuestion e grave as respostas em `config/nfse-config.json`, seguindo o formato de
`config/nfse-config.example.json`. O arquivo real é pessoal e fica fora do git (`.gitignore`):
1. "Você optou pela sistemática do IBS/CBS?" → `geral.preencherIBSCBS` (padrão Não)
2. "Qual categoria geralmente você emite a nota fiscal?" Prestador/Fornecedor (padrão) | Tomador/Adquirente | Intermediário → `geral.categoriaEmitente`
3. "Qual Regime de Apuração dos Tributos do Simples Nacional?" → `geral.regimeApuracaoSN`
   - `1` federais e municipal pelo SN (padrão) · `2` federais pelo SN e ISSQN pela NFS-e · `3` federais e municipal pela NFS-e
4. "Você trabalha com compras governamentais?" (padrão Não) → `geral.comprasGovernamentais`
5. Local da prestação: Brasil (padrão) ou exterior excepcional → `geral.tomadorLocal`
6. "Trabalha com intermediários?" → `geral.trabalhaComIntermediarios`
7. "Em qual município presta serviços?" e "Presta fora do município? Quais os principais?" → `servico.municipioPadrao`, `servico.municipiosFrequentes` (formato `Cidade/UF`)
8. "Usa somente o código 17.14.01 (advocacia) ou outro?" → `servico.codigoTributacao`
9. "Trabalha com alguma hipótese de imunidade de ISSQN?" → `servico.imunidadeISSQN`
10. Item NBS (multiSelect): 113011000 criminal · 113012000 outras áreas exceto tributária · 113019000 não classificados · 113031000 consultoria tributária PJ → `servico.nbsFrequentes`; se só um, também `servico.nbsPadrao`
11. Descrição padrão: "Serviços advocatícios" | criar a sua | sempre pedir → `servico.descricaoPadrao` / `servico.semprePedirDescricao`
12. Usa o campo Informações Complementares? → `servico.usaInformacoesComplementares`
13. Alíquota do Simples Nacional (ex.: 9,00) → `valores.aliquotaSimplesNacional`

Os fluxos com IBS/CBS = Sim, intermediário, tomador no exterior, compras governamentais e imunidade
**ainda não estão automatizados**: se a configuração ou o lançamento pedir um deles, avise e não rode.

## 2. Dados do lançamento (cada nota)
Obrigatórios — pergunte se faltar:
- **CPF/CNPJ do tomador** (`--cpf`)
- **Valor** (`--valor`, ex.: `1.500,00`)
- **Data de competência** (`--data dd/mm/aaaa`): padrão hoje, mas **confirme** com o usuário. Não pode ser futura.
- **Local da prestação** (`--municipio Cidade/UF`): se só houver um município na config, use-o; se houver vários, **pergunte sempre** (erro aqui gera multa/reemissão).

Opcionais: `--nome` (o portal busca pelo CPF/CNPJ; só necessário se ele não retornar), `--email`, `--telefone`,
`--desconto` (incondicionado), `--descricao` (obrigatório se `semprePedirDescricao`), `--complementar`,
`--codigo` (se diferente de 17.14.01), `--nbs` (pergunte se houver vários em `nbsFrequentes`), `--aliquota`.

Antes de rodar, mostre um resumo curto (tomador, valor, data, município, NBS, descrição) e peça OK.

## 3. Rodar
Primeiro valide sem abrir o navegador:
```bash
node scripts/nfse.mjs --cpf ... --valor ... --data ... --dry-config
```
Depois rode **headed** em background (o processo só termina quando o usuário fechar a janela):
```bash
node scripts/nfse.mjs --cpf ... --valor ... --data ... [--municipio ...] [demais]
```
(`--headless` roda sem janela e fecha no fim; `--slowmo 400` deixa mais lento para acompanhar.)

## 4. Resultado
- O script imprime o texto da Tela 4 entre `==== REVISÃO ====` e salva evidências em `runs/<timestamp>/`
  (`resumo.json`, screenshots `1-pessoas-ok.png`, `2-servico-ok.png`, `4-revisao.png`, ou `erro.png`).
- Mostre ao usuário: tomador, valor, local/incidência, NBS, descrição, valor líquido.
- Lembre: **a nota ainda não foi emitida** — ele confere e clica "Emitir NFS-e" no navegador.
- Em erro: leia a mensagem (`[Etapa] ...`), abra `runs/<timestamp>/erro.png` e explique. Mensagens do portal
  vêm do modal "Mensagem do Sistema" (ex.: "Não é permitido informar o mesmo CPF/CNPJ mais de uma vez").

## Mapa técnico do portal (para manutenção)
- Login `#Inscricao`/`#Senha` → `/Dashboard`. Fluxo: `/DPS/Pessoas` → `/DPS/Servico` → `/DPS/Tributacao` → `/DPS/EmitirNFSe`.
- Radios são inputs escondidos: clicar no `<label>` pai. Selects "chosen": setar via jQuery + `change`.
- Município e Código de Tributação são select2 com AJAX, renderizados com ~22px: abrir com `$(id).select2('open')` e digitar.
- Tela 1 só habilita após escolher IBS/CBS; município/CNPJ/Opção SN do prestador vêm do cadastro após a data.
- Compras governamentais e Destinatário ficam desabilitados com IBS/CBS = Não.
- Tela 3: valor é máscara monetária (digitar centavos); alíquota SN já vem do cadastro (9,00); ISSQN calculado aparece "-" no SN.
- Botão de emissão: `#btnProsseguir` — **proibido** na automação.
