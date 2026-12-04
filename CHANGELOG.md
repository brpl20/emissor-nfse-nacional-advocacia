# Changelog

## [Unreleased]
### Added
- `scripts/nfse.mjs`: automação Playwright do Emissor Nacional NFS-e que preenche Pessoas → Serviço → Valores e para na Tela 4 (revisão), sem emitir.
- `config/nfse-config.json`: padrões do onboarding (IBS/CBS não, prestador, SN regime 1, Cascavel/PR, 17.14.01, NBS 113012000, "Serviços advocatícios", alíquota SN 9%).
- Skill `.claude/skills/emitir-nfse`: onboarding, coleta de dados do lançamento e execução headed.
- Testes unitários (`npm test`) das funções de parsing/normalização.
- README com instalação via Claude Code e uso pela CLI.

### Changed
- `config/nfse-config.json` deixa de ser versionado (está no `.gitignore`); novos usuários passam pelo onboarding. Modelo em `config/nfse-config.example.json`.
- `scripts/nfse.mjs` avisa para fazer o onboarding quando a config não existe.
