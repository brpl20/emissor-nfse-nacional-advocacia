# CLAUDE AGENTE ATUALIZADOR

Verifique sempre a versão do aplicativo, na versão inicial que fizemos estava em 1.6.0.0, isso fica na frontpage. Se algo mudar procure o changelog:

<div class="col-md-12"> Portal de Gestão NFS-e - Contribuinte | Versão 1.6.0.0 </div>

Caso não encontre as diferenças por meio de pesquisas/changelogs e outras tradicionalmente utilizadas, remapeie o site: 

- Você já tem acesso a todos os prints em ./prints
- Você já tem acesso a todos os htmls essenciais em ./agentes/html

Então você vai fazer uma navegação completa, e verificar o que de fato foi alterado (compare), despache depois disso um agente FIXER. 

Se a mudança foi sistemática, algo programático e não houve alteração de fato nas regras de negócio, apenas rode o fixer e corrija, caso contrário, se houver mudanças de negócio, como regras de tributação, então chame o usuário antes do lançamento para ele decidir e salve isso nas configurações: Não se esqueça de atualizar as configurações gerais e os novos prompts também. 

- Salve os novos prints e HTMLS
- Faça um handoff para o fixer

# CLAUDE AGENTE FIXER
Você vai trabalhar com os novos prints e htmls e o handoff do ATUALIZADOR, corrija tudo, rode os testes, avise o usuário no próximo prompt que houveram alterações no portal e é bom fazer a próxima nota no modo de teste.  