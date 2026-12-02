# Racional — 2026-12-01 — Testar até a última tela e criar a skill

## Pedido do usuário
- Seguir o prompt de `agents/racional-prompt-inicial/prompt-html.md`.
- **Primeiro testar a automação até a última tela (Tela 4 – revisão), SEM clicar em "Emitir NFS-e"**, para poder debugar e entender o que será feito antes de qualquer ação real.
- Credenciais da conta: `.env` (`LOGIN`, `PASS`). Nunca imprimir/commitar.
- Objetivo final: uma **skill** que ajuda na emissão das notas fiscais.
- Fora de escopo por enquanto: **impressão/download da nota** (só depois da versão funcionando; o usuário vai atualizar).
- O usuário acompanha a primeira execução **headed** (navegador visível).

## Regras de negócio derivadas
- Modo padrão = **dry-run**: preenche tudo, para na Tela 4 e mantém o navegador aberto.
- A emissão real só pode existir atrás de flag explícita + confirmação humana.
- Defaults do usuário (do prompt inicial): IBS/CBS = Não; Emitente = Prestador; Regime SN = federais e municipal pelo SN;
  Compras governamentais = Não; Tomador no Brasil; Intermediário não informado; Local = Cascavel/PR;
  Código 17.14.01; Imunidade = Não; NBS 113012000; Descrição "Serviços advocatícios"; Alíquota SN 9%.

## Descobertas na exploração do portal (2026-12-01)
- LOGIN do `.env` é o **CNPJ** do escritório; usá-lo como tomador gera "Não é permitido informar o mesmo CPF/CNPJ mais de uma vez".
- Sem captcha no login. Fluxo: /DPS/Pessoas → /DPS/Servico → /DPS/Tributacao → /DPS/EmitirNFSe.
- Compras governamentais e Destinatário ficam desabilitados quando IBS/CBS = Não (não é preciso responder).
- Alíquota SN 9,00 já vem preenchida do cadastro; o portal busca o nome do tomador pelo CPF.
- Teste de validação feito com o CPF do sócio (do próprio prompt) e R$ 1,00 — parado na Tela 4, nada emitido.
- Decisão: a automação nunca clica em "Emitir NFS-e"; a emissão é manual no navegador headed. Impressão fica para depois.
