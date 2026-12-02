

Depois do Login, temos este elementos para selecionar "Emissão de Nova nota Fiscal"
    <a href="/EmissorNacional/DPS/Pessoas" class="btnAcesso" data-toggle="tooltip" data-original-title="Nova NFS-e - Emissão Completa">
                <img src="/EmissorNacional/img/menu-nova-35.svg" alt="Nova NFS-e">
            </a>

Depois nesta tela:

    Preencher Informações:
        Preencher Informações Gerais:
            Preencher as informações IBS/CBS?*
                Existe duas opçòes, Sim e não,
                    No meu caso específico, Nunca preencher, ou seja, sempre selecione "Não"

            Data de Competência: Sempre o dia da emissão de nota, mas pergunte ao usuário, pode ser alguma outra data


        HTML:

                <div class="pnlCollapse">
        <h2>Informações Gerais</h2>

        <div id="pnlInfoIBSCBS" style="padding: 0 20px;">
            <div class="form-group form-group-lg">
                <label class="control-label"><span>Preencher as informações IBS/CBS?<span class="asterisco">*</span></span></label>
                <div class="radio-options">
                    <div class="radiobutton inline"><label><input class="PreencherInfoIBSCBS" id="PreencherInfoIBSCBS" name="PreencherInfoIBSCBS" type="radio" value="1">Sim<span class="cr"><i class="cr-icon"></i></span></label></div>
                    <div class="radiobutton inline"><label><input class="PreencherInfoIBSCBS" id="PreencherInfoIBSCBS" name="PreencherInfoIBSCBS" type="radio" value="0">Não<span class="cr"><i class="cr-icon"></i></span></label></div>
                </div>
                <span class="field-validation-valid text-danger" data-valmsg-for="PreencherInfoIBSCBS" data-valmsg-replace="true"></span>
            </div>

            <div class="retratil" style="padding-left: 0;display:none;">
                <div class="bd-callout bd-callout-info" style="margin: 0;">
                    Para emissões com IBS/CBS destacado, a data de competência deve ser igual ou maior a 01/01/2026.
                </div>
            </div>
        </div>

        <div class="retratil" style="padding-top: 20px; padding-bottom: 0;">
            <div class="row">
                <div class="col-md-3">
                    <div class="form-group form-group-lg">
                        <label class="control-label"><span>Data de Competência<span class="asterisco">*</span></span><a class="" data-content="Refere-se à data em que o serviço foi prestado. Para maiores informações, consulte a legislação do município onde incidirá o ISSQN." data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                        <div class="input-group input-group-lg"><input class="form-control data" data-date-end-date="01-12-2026" data-val="true" data-val-date="O campo Data de Competência deve ser uma data." id="DataCompetencia" name="DataCompetencia" type="text" value="" disabled=""><span class="input-group-btn"><button class="btn btn-lg btn-default btnCalendario" data-original-title="Abrir calendário" data-toggle="tooltip" id="btn_DataCompetencia" type="button" disabled=""><div class="btn-calendario"></div></button></span></div>
                        <span class="field-validation-valid text-danger" data-valmsg-for="DataCompetencia" data-valmsg-replace="true"></span>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-md-12">
                    <div class="checkbox">
                        <label>
<input data-val="true" data-val-required="The Informar série e número da DPS field is required." disabled="" id="InformarSerieNumeroDPS" name="InformarSerieNumeroDPS" type="checkbox" value="true">                            <span class="cr"><i class="cr-icon fa fa-check"></i></span>
                            <span class="cr-text">
                                Informar série e número da DPS
                            </span>
                        </label>
                    </div>
                </div>
            </div>
            <div id="pnlTrascricaoDPS" style="display:none;">
                <div class="bd-callout bd-callout-info">
                    O número e a série da DPS são campos obrigatórios de controle da DPS que ajudam a identificar unicamente uma DPS.
                    Em geral, campos são gerados automaticamente pelo sistema para cada emitente de NFS-e.
                    No entanto, existem situções em que o emitente ainda necessita controlá-los ou deverá informá-los manualmente.
                    O sistema emissor permite que o emitente possa informar o número de série (transcrever o número de série) que foi repassado ao não emitente da NFS-e.
                </div>
                <div class="row">
                    <div class="col-md-4">
                        <div class="form-group form-group-lg">
                            <label class="control-label"><span>Série<span class="asterisco">*</span></span><a class="" data-content="A série transcrita manualmente para a DPS deve ser um número dentro da faixa definida para este fim, que é de 80000 até 89999." data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                            <input class="form-control numerico" data-val="true" data-val-length="The field Série must be a string with a maximum length of 5." data-val-length-max="5" id="SerieDPS" maxlength="5" name="SerieDPS" type="text" value="">
                            <span class="field-validation-valid text-danger" data-valmsg-for="SerieDPS" data-valmsg-replace="true"></span>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="form-group form-group-lg">
                            <label class="control-label"><span>Número da DPS<span class="asterisco">*</span></span></label>
                            <input class="form-control num15pos" data-val="true" data-val-length="The field Número da DPS must be a string with a maximum length of 15." data-val-length-max="15" id="NumeroDPS" maxlength="15" name="NumeroDPS" type="text" value="">
                            <span class="field-validation-valid text-danger" data-valmsg-for="NumeroDPS" data-valmsg-replace="true"></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </div>



    Emitente da NFS-E:
        Temos três opçòes:  Prestador/Fornecedor  => "
                            Tomador/Adquirente    =>
                            INtermediário         =>

        No meu caso, sempre vai ser Prestador/Fornecedor, a menos que eu fale expressamente
        Os outros campos serão apenas: Municipio... a única opção selecionável é
            Regime de Apuração dos Tributos no Simples Nacional*
             Dos tributos federais e municipal pelo Simples Nacional



        HTML:
            <div class="pnlCollapse semi-aberto emitente">
        <h2>Emitente da NFS-e</h2>
        <div style="padding: 0 20px;">

            <div class="row" style="margin-top: 5px;margin-bottom: 0;">
                <div class="col-md-9">
                    <div class="form-group">
                        <label class="control-label"><span>Você irá emitir esta NFS-e como?<span class="asterisco">*</span></span><a class="" data-content="A NFS-e poderá ser emitida por um Prestador, Tomador ou Intermediário. No entanto, as emissões de NFS-e por Tomador e Intermediário não estão disponíveis. Não há previsão para disponibilização destas emissões no Sistema Nacional NFS-e." data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                        <div class="radio-options">
                            <div class="radiobutton "><label><input checked="checked" id="TipoEmitente" name="TipoEmitente" type="radio" value="1">Prestador/Fornecedor<span class="cr"><i class="cr-icon"></i></span></label></div>
                            <div class="radiobutton "><label><input id="TipoEmitente" name="TipoEmitente" type="radio" value="2">Tomador/Adquirente<span class="cr"><i class="cr-icon"></i></span></label></div>
                            <div class="radiobutton "><label><input id="TipoEmitente" name="TipoEmitente" type="radio" value="3">Intermediário<span class="cr"><i class="cr-icon"></i></span></label></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-md-8">
                    <div class="form-group form-group-lg">
                        <input id="Prestador_EnderecoNacional_NomeMunicipio" name="Prestador.EnderecoNacional.NomeMunicipio" type="hidden" value="Cascavel/PR">
                        <label class="control-label"><span>Município<span class="asterisco">*</span></span></label>
                        <select class="form-control form-chosen" data-val="true" data-val-number="O campo Município deve ser um número." id="Prestador_EnderecoNacional_CodigoMunicipio" name="Prestador.EnderecoNacional.CodigoMunicipio" readonly="readonly" selected="selected" style="display: none;"><option value=""></option><option value="4104808">Cascavel/PR</option></select><div class="chosen-container chosen-container-single chosen-container-single-nosearch chosen-disabled" style="width: 100%;" title="" id="Prestador_EnderecoNacional_CodigoMunicipio_chosen"><a class="chosen-single" tabindex="-1"><span>Cascavel/PR</span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off" readonly="" disabled=""></div><ul class="chosen-results"></ul></div></div>
                        <span class="field-validation-valid text-danger" data-valmsg-for="Prestador.EnderecoNacional.CodigoMunicipio" data-valmsg-replace="true"></span>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="form-group form-group-lg">
                            <label id="lblIMPrestador" class="control-label"><span>Indicador Municipal<span class="asterisco" style="display: none;">*</span></span></label>
                        <select class="form-control form-chosen" data-val="true" data-val-length="The field Indicador Municipal must be a string with a maximum length of 15." data-val-length-max="15" id="Prestador_InscricaoMunicipal" name="Prestador.InscricaoMunicipal" readonly="readonly" selected="selected" style="display: none;"><option value=""></option></select><div class="chosen-container chosen-container-single chosen-container-single-nosearch chosen-disabled" style="width: 100%;" title="" id="Prestador_InscricaoMunicipal_chosen"><a class="chosen-single chosen-default" tabindex="-1"><span></span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off" readonly="" disabled=""></div><ul class="chosen-results"></ul></div></div>
                        <span class="field-validation-valid text-danger" data-valmsg-for="Prestador.InscricaoMunicipal" data-valmsg-replace="true"></span>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-md-4">
                    <div class="form-group form-group-lg">
                        <label class="control-label">CNPJ</label>
                        <input class="form-control cpfcnpj-alfanumerico" data-val="true" data-val-length="The field CPF/CNPJ must be a string with a maximum length of 18." data-val-length-max="18" id="Prestador_Inscricao" maxlength="18" name="Prestador.Inscricao" readonly="readonly" type="text" value="">
                    </div>
                </div>
                <div class="col-md-8">
                    <div class="form-group form-group-lg">
                        <label class="control-label">Razão Social</label>
                        <input class="form-control" data-val="true" data-val-length="The field Nome/Razão Social must be a string with a maximum length of 150." data-val-length-max="150" id="Prestador_Nome" maxlength="150" name="Prestador.Nome" readonly="readonly" type="text" value="">
                    </div>
                </div>
            </div>
                <div class="row">
                    <div class="col-md-12">
                        <div class="form-group form-group-lg">
                            <label class="control-label"><span>Opção no Simples Nacional<span class="asterisco">*</span></span><a class="" data-content="ME ou EPP optante pelos Simples Nacional de acordo com LC 123/2006" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                            <input id="SimplesNacional_Opcao" name="SimplesNacional.Opcao" type="hidden" value="3">
                            <input id="txtOpcaoSN" type="text" class="form-control" value="NENHUM" disabled="disabled">
                            <span class="field-validation-valid text-danger" data-valmsg-for="SimplesNacional.Opcao" data-valmsg-replace="true"></span>
                        </div>
                    </div>
                </div>
                <div id="pnlRegimeApuracaoTributosSN" class="row" style="">
                    <div class="col-md-12">
                        <div class="form-group form-group-lg">
                            <label class="control-label"><span>Regime de Apuração dos Tributos no Simples Nacional<span class="asterisco">*</span></span></label>
                            <select class="form-control form-chosen" id="SimplesNacional_RegimeApuracaoTributosSN" name="SimplesNacional.RegimeApuracaoTributosSN" style="display: none;"><option value="">Selecione...</option>
<option value="1">Regime de apuração dos tributos federais e municipal pelo Simples Nacional</option>
<option value="2">Regime de apuração dos tributos federais pelo Simples Nacional e o ISSQN pela NFS-e conforme respectiva legislação municipal do tributo</option>
<option value="3">Regime de apuração dos tributos federais e municipal pela NFS-e conforme respectivas legislações federal e municipal de cada tributo</option>
</select><div class="chosen-container chosen-container-single chosen-container-single-nosearch" style="width: 100%;" title="" id="SimplesNacional_RegimeApuracaoTributosSN_chosen"><a class="chosen-single" tabindex="-1"><span>Selecione...</span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off" readonly=""></div><ul class="chosen-results"></ul></div></div>
                            <span class="field-validation-valid text-danger" data-valmsg-for="SimplesNacional.RegimeApuracaoTributosSN" data-valmsg-replace="true"></span>
                        </div>
                    </div>
                </div>
        </div>
        <div style="padding: 0 20px 15px; margin-top: 20px;">
                <button id="btnMaisInfoEmitente" class="btn btn-lg btn-info" ativo="Ocultar detalhes do emitente" inativo="Exibir detalhes do emitente">
                    Exibir detalhes do emitente
                </button>
        </div>
        <div id="pnlMaisInfo" style="display:none;padding: 0 20px;">
            <div class="row">
                <div class="col-md-4">
                    <div class="form-group form-group-lg">
                        <label class="control-label">Telefone</label>
                        <input class="form-control" data-val="true" data-val-length="The field Telefone must be a string with a maximum length of 14." data-val-length-max="14" id="Prestador_Telefone" maxlength="14" name="Prestador.Telefone" readonly="readonly" type="text" value="">
                        <span class="field-validation-valid text-danger" data-valmsg-for="Prestador.Telefone" data-valmsg-replace="true"></span>
                    </div>
                </div>
                <div class="col-md-8">
                    <div class="form-group form-group-lg">
                        <label class="control-label">E-mail</label>
                        <input class="form-control" data-val="true" data-val-length="The field E-mail must be a string with a maximum length of 80." data-val-length-max="80" id="Prestador_Email" maxlength="80" name="Prestador.Email" readonly="readonly" type="text" value="">
                        <span class="field-validation-valid text-danger" data-valmsg-for="Prestador.Email" data-valmsg-replace="true"></span>
                    </div>
                </div>
            </div>
            <div id="pnlEmitenteEnderecoBrasil" class="enderecoBrasil">
                <input data-val="true" data-val-required="The IndicadorEnderecoAlterado field is required." id="Prestador_EnderecoNacional_IndicadorEnderecoAlterado" name="Prestador.EnderecoNacional.IndicadorEnderecoAlterado" type="hidden" value="False">
                <div class="row">
                    <div class="col-md-3">
                        <div class="form-group form-group-lg">
                            <label class="control-label">CEP</label>
                            <div class="input-group input-group-lg"><input autocomplete="off" class="form-control cep" data-val="true" data-val-length="The field CEP must be a string with a maximum length of 10." data-val-length-max="10" id="Prestador_EnderecoNacional_CEP" maxlength="10" name="Prestador.EnderecoNacional.CEP" type="text" value=""><span class="input-group-btn"><button class="btn btn-lg btn-default" id="btn_Prestador_EnderecoNacional_CEP" type="button"><i class="fa fa-search"></i></button></span></div>
                            <span class="field-validation-valid text-danger" data-valmsg-for="Prestador.EnderecoNacional.CEP" data-valmsg-replace="true"></span>
                        </div>
                    </div>
                    <div class="col-md-9">
                        <div class="form-group form-group-lg">
                            <label class="control-label">Logradouro</label>
                            <input class="form-control" data-val="true" data-val-length="The field Logradouro must be a string with a maximum length of 255." data-val-length-max="255" id="Prestador_EnderecoNacional_Logradouro" maxlength="255" name="Prestador.EnderecoNacional.Logradouro" type="text" value="">
                            <span class="field-validation-valid text-danger" data-valmsg-for="Prestador.EnderecoNacional.Logradouro" data-valmsg-replace="true"></span>
                        </div>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-2">
                        <div class="form-group form-group-lg">
                            <label class="control-label">Número</label>
                            <input autocomplete="off" class="form-control" data-val="true" data-val-length="The field Número must be a string with a maximum length of 60." data-val-length-max="60" id="Prestador_EnderecoNacional_Numero" maxlength="60" name="Prestador.EnderecoNacional.Numero" type="text" value="">
                            <span class="field-validation-valid text-danger" data-valmsg-for="Prestador.EnderecoNacional.Numero" data-valmsg-replace="true"></span>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="form-group form-group-lg">
                            <label class="control-label">Complemento</label>
                            <input class="form-control" data-val="true" data-val-length="The field Complemento must be a string with a maximum length of 156." data-val-length-max="156" id="Prestador_EnderecoNacional_Complemento" maxlength="156" name="Prestador.EnderecoNacional.Complemento" type="text" value="">
                            <span class="field-validation-valid text-danger" data-valmsg-for="Prestador.EnderecoNacional.Complemento" data-valmsg-replace="true"></span>
                        </div>
                    </div>
                    <div class="col-md-7">
                        <div class="form-group form-group-lg">
                            <label class="control-label">Bairro</label>
                            <input class="form-control" data-val="true" data-val-length="The field Bairro must be a string with a maximum length of 60." data-val-length-max="60" id="Prestador_EnderecoNacional_Bairro" maxlength="60" name="Prestador.EnderecoNacional.Bairro" type="text" value="">
                            <span class="field-validation-valid text-danger" data-valmsg-for="Prestador.EnderecoNacional.Bairro" data-valmsg-replace="true"></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    Compras governamentais:
        Duas opções: Sim/Não
            No meu caso vai ser sempre Não
                <div id="pnlComprasGov" class="pnlCollapse semi-aberto">
        <h2>Compras Governamentais</h2>
        <div style="padding: 0 20px;">
            <div class="form-group form-group-lg">
                <label class="control-label"><span>A operação se trata de uma compra governamental?<span class="asterisco" style="display: none;">*</span></span><a class="" data-content="Para emissões com IBS/CBS destacado as informações referentes à compras governamentais devem ser preenchidas. O endereço do Tomador/Adquirente será configurado para Brasil obrigatoriamente." data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                <div class="radio-options">
                    <div class="radiobutton inline"><label><input class="EhCompraGovernamental" id="EhCompraGovernamental" name="EhCompraGovernamental" type="radio" value="1" disabled="">Sim<span class="cr"><i class="cr-icon"></i></span></label></div>
                    <div class="radiobutton inline"><label><input class="EhCompraGovernamental" id="EhCompraGovernamental" name="EhCompraGovernamental" type="radio" value="0" disabled="">Não<span class="cr"><i class="cr-icon"></i></span></label></div>
                </div>
                <span class="field-validation-valid text-danger" data-valmsg-for="EhCompraGovernamental" data-valmsg-replace="true"></span>
            </div>
        </div>
        <div class="retratil" style="padding-top: 0;display:none;">
            <div id="pnlTipoCompraGov" class="row">
                <div class="col-md-4">
                    <div class="form-group form-group-lg">
                        <label class="control-label"><span>Tipo de ente governamental<span class="asterisco" style="display: none;">*</span></span></label>
                        <select class="form-control form-chosen" id="TipoEnteGov" name="TipoEnteGov" disabled="" style="display: none;"><option value="">Selecione...</option>
<option value="1">União</option>
<option value="2">Estado</option>
<option value="3">Distrito Federal</option>
<option value="4">Município</option>
</select><div class="chosen-container chosen-container-single chosen-container-single-nosearch" style="width: 100%;" title="" id="TipoEnteGov_chosen"><a class="chosen-single" tabindex="-1"><span>Selecione...</span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off" readonly="" disabled=""></div><ul class="chosen-results"></ul></div></div>
                        <span class="field-validation-valid text-danger" data-valmsg-for="TipoEnteGov" data-valmsg-replace="true"></span>
                    </div>
                </div>
            </div>
        </div>
    </div>


Tomador/Adquirente do Serviço: Sempre no Brasil

    HTML:
        <div id="pnlTomador" data-tipopessoa="Tomador" class="pnlCollapse semi-aberto" style="">
        <h2>Tomador/Adquirente do Serviço</h2>
        <div style="padding: 0 20px;">
            <div class="form-group form-group-lg">
                <label class="control-label"><span>Onde está localizado o estabelecimento/domicílio?<span class="asterisco">*</span></span></label>


                <div class="radio-options">
                    <div class="radiobutton inline"><label><input checked="checked" class="Tomador_LocalDomicilio" data-val="true" data-val-number="O campo Onde está localizado o estabelecimento/domicílio? deve ser um número." id="Tomador_LocalDomicilio" name="Tomador.LocalDomicilio" type="radio" value="1">Brasil<span class="cr"><i class="cr-icon"></i></span></label></div>
                    <div class="radiobutton inline"><label><input class="Tomador_LocalDomicilio" id="Tomador_LocalDomicilio" name="Tomador.LocalDomicilio" type="radio" value="2">Exterior<span class="cr"><i class="cr-icon"></i></span></label></div>
                    <div class="radiobutton inline"><label><input class="Tomador_LocalDomicilio" id="Tomador_LocalDomicilio" name="Tomador.LocalDomicilio" type="radio" value="0">Tomador/Adquirente não informado<span class="cr"><i class="cr-icon"></i></span></label></div>
                </div>
            </div>
        </div>
        <div class="retratil" style="padding-top: 0;">
            <div id="pnlInscricaoBrasil" class="row" style="">
                <div class="col-md-4">
                    <div class="form-group form-group-lg">
                        <label class="control-label"><span>CPF/CNPJ<span class="asterisco">*</span></span></label>
                        <div class="input-group input-group-lg"><input class="form-control cpfcnpj-alfanumerico" data-val="true" data-val-length="The field CPF/CNPJ must be a string with a maximum length of 18." data-val-length-max="18" id="Tomador_Inscricao" maxlength="18" name="Tomador.Inscricao" type="text" value=""><span class="input-group-btn"><button class="btn btn-lg btn-default" data-original-title="Pesquisar CPF/CNPJ" data-toggle="tooltip" id="btn_Tomador_Inscricao_pesquisar" type="button"><i class="fa fa-search"></i></button><button class="btn btn-lg btn-default btn-group-separado" data-original-title="Últimos Tomadores" data-toggle="tooltip" id="btn_Tomador_Inscricao_historico" type="button"><i class="fa fa-users"></i></button></span></div>
                        <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.Inscricao" data-valmsg-replace="true"></span>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="form-group form-group-lg">
                        <label class="control-label"><span>Indicador Municipal</span></label>
                        <input class="form-control num15pos" data-val="true" data-val-length="The field Indicador Municipal must be a string with a maximum length of 15." data-val-length-max="15" id="Tomador_InscricaoMunicipal" maxlength="15" name="Tomador.InscricaoMunicipal" type="text" value="">
                    </div>
                </div>
            </div>
            <div id="pnlInscricaoExterior" style="display:none;">
                <div class="row">
                    <div class="col-md-12">
                        <div class="form-group form-group-lg">
                            <label class="control-label"><span>O NIF será informado?<span class="asterisco">*</span></span><a class="" data-content="NIF - Número de Indentificação Fiscal - É o número fornecido pelo órgão de administração tributária do exterior e que identifica a  pessoa física ou jurídica externa ao Brasil (equivale ao CPF ou CNPJ, identificando a pessoa física ou jurídica no exterior)." data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                            <div class="radio-options">
                                <div class="radiobutton inline"><label><input id="Tomador_NIFInformado" name="Tomador.NIFInformado" type="radio" value="1">Sim<span class="cr"><i class="cr-icon"></i></span></label></div>
                                <div class="radiobutton inline"><label><input id="Tomador_NIFInformado" name="Tomador.NIFInformado" type="radio" value="0">Não<span class="cr"><i class="cr-icon"></i></span></label></div>
                            </div>
                            <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.NIFInformado" data-valmsg-replace="true"></span>
                        </div>
                    </div>
                </div>
                <div class="row">
                    <div class="col-sm-12 col-md-4">
                        <div id="pnlTomadorNumeroNIF" class="form-group form-group-lg" style="display:none;">
                            <label class="control-label"><span>NIF<span class="asterisco">*</span></span></label>
                            <div class="input-group input-group-lg"><input class="form-control" data-val="true" data-val-length="The field NIF must be a string with a maximum length of 40." data-val-length-max="40" id="Tomador_NIF" maxlength="40" name="Tomador.NIF" type="text" value=""><span class="input-group-btn"><button class="btn btn-lg btn-default btn-group-separado" data-original-title="Últimos Tomadores" data-toggle="tooltip" id="btn_Tomador_NIF_historico" type="button"><i class="fa fa-users"></i></button></span></div>
                            <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.NIF" data-valmsg-replace="true"></span>
                        </div>
                    </div>
                </div>
                <div class="row">
                    <div class="col-sm-12 col-md-4">
                        <div id="pnlTomadorMotivoNaoInformacaoNIF" class="form-group form-group-lg" style="display:none;">
                            <label class="control-label"><span>Motivo da não informação do NIF<span class="asterisco">*</span></span></label>
                            <select class="form-control form-chosen" id="Tomador_MotivoNaoInformacaoNIF" name="Tomador.MotivoNaoInformacaoNIF" style="display: none;"><option value="">Selecione...</option>
<option value="1">Dispensado do NIF</option>
<option value="2">Não exigência do NIF</option>
</select><div class="chosen-container chosen-container-single chosen-container-single-nosearch" style="width: 100%;" title="" id="Tomador_MotivoNaoInformacaoNIF_chosen"><a class="chosen-single" tabindex="-1"><span>Selecione...</span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off" readonly=""></div><ul class="chosen-results"></ul></div></div>
                            <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.MotivoNaoInformacaoNIF" data-valmsg-replace="true"></span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-md-12">
                    <div class="form-group form-group-lg">
                        <label class="control-label"><span>Nome/Razão Social<span class="asterisco">*</span></span></label>
                        <input class="form-control" data-val="true" data-val-length="The field Nome/Razão Social must be a string with a maximum length of 150." data-val-length-max="150" id="Tomador_Nome" maxlength="150" name="Tomador.Nome" readonly="readonly" type="text" value="">
                        <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.Nome" data-valmsg-replace="true"></span>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-md-4">
                    <div class="form-group form-group-lg">
                        <label class="control-label"><span>Telefone</span></label>
                        <input class="form-control telefone" data-val="true" data-val-length="The field Telefone must be a string with a maximum length of 14." data-val-length-max="14" id="Tomador_Telefone" maxlength="14" name="Tomador.Telefone" type="text" value="">
                    </div>
                </div>
                <div class="col-md-8">
                    <div class="form-group form-group-lg">
                        <label class="control-label"><span>E-mail</span></label>
                        <input class="form-control" data-val="true" data-val-length="The field E-mail must be a string with a maximum length of 80." data-val-length-max="80" id="Tomador_Email" maxlength="80" name="Tomador.Email" type="text" value="">
                        <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.Email" data-valmsg-replace="true"></span>
                    </div>
                </div>
            </div>
            <div id="pnlTomadorInformarEnderecoCheck" class="row" style="">
                <div class="col-md-12">
                    <div class="checkbox">
                        <label>
                            <input data-val="true" data-val-required="The Informar endereço field is required." id="Tomador_InformarEndereco" name="Tomador.InformarEndereco" type="checkbox" value="true">
                            <span class="cr"><i class="cr-icon fa fa-check"></i></span>
                            <span class="cr-text">
                                Informar endereço
                            </span>
                        </label>
                    </div>
                </div>
            </div>
            <div id="pnlTomadorEndereco" style="display:none;">
                <div id="pnlTomadorEnderecoBrasil" class="enderecoBrasil" style="">
                    <div class="row">
                        <div class="col-md-3">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>CEP<span class="asterisco">*</span></span></label>
                                <div class="input-group input-group-lg"><input autocomplete="off" class="form-control cep" data-val="true" data-val-length="The field CEP must be a string with a maximum length of 10." data-val-length-max="10" id="Tomador_EnderecoNacional_CEP" maxlength="10" name="Tomador.EnderecoNacional.CEP" type="text" value=""><span class="input-group-btn"><button class="btn btn-lg btn-default" id="btn_Tomador_EnderecoNacional_CEP" type="button"><i class="fa fa-search"></i></button></span></div>
                                <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.EnderecoNacional.CEP" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                        <div class="col-md-9">
                            <div class="form-group form-group-lg">
                                <input data-val="true" data-val-number="O campo Município deve ser um número." id="Tomador_EnderecoNacional_CodigoMunicipio" name="Tomador.EnderecoNacional.CodigoMunicipio" type="hidden" value="">
                                <label class="control-label"><span>Município</span></label>
                                <input class="form-control" id="Tomador_EnderecoNacional_NomeMunicipio" name="Tomador.EnderecoNacional.NomeMunicipio" readonly="readonly" type="text" value="">
                                <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.EnderecoNacional.NomeMunicipio" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-5">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Bairro<span class="asterisco">*</span></span></label>
                                <input autocomplete="off" class="form-control bairro" data-val="true" data-val-length="The field Bairro must be a string with a maximum length of 60." data-val-length-max="60" id="Tomador_EnderecoNacional_Bairro" maxlength="60" name="Tomador.EnderecoNacional.Bairro" type="text" value="">
                                <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.EnderecoNacional.Bairro" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                        <div class="col-md-7">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Logradouro<span class="asterisco">*</span></span></label>
                                <input autocomplete="off" class="form-control logradouro" data-val="true" data-val-length="The field Logradouro must be a string with a maximum length of 255." data-val-length-max="255" id="Tomador_EnderecoNacional_Logradouro" maxlength="255" name="Tomador.EnderecoNacional.Logradouro" type="text" value="">
                                <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.EnderecoNacional.Logradouro" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-3">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Número<span class="asterisco">*</span></span></label>
                                <input autocomplete="off" class="form-control" data-val="true" data-val-length="The field Número must be a string with a maximum length of 60." data-val-length-max="60" id="Tomador_EnderecoNacional_Numero" maxlength="60" name="Tomador.EnderecoNacional.Numero" type="text" value="">
                                <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.EnderecoNacional.Numero" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                        <div class="col-md-9">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Complemento</span></label>
                                <input autocomplete="off" class="form-control" data-val="true" data-val-length="The field Complemento must be a string with a maximum length of 156." data-val-length-max="156" id="Tomador_EnderecoNacional_Complemento" maxlength="156" name="Tomador.EnderecoNacional.Complemento" type="text" value="">
                            </div>
                        </div>
                    </div>
                </div>
                <div id="pnlTomadorEnderecoExterior" style="display:none;">
                    <div class="row">
                        <div class="col-md-8">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Logradouro<span class="asterisco">*</span></span></label>
                                <input autocomplete="off" class="form-control" data-val="true" data-val-length="The field Logradouro must be a string with a maximum length of 255." data-val-length-max="255" id="Tomador_EnderecoExterior_Logradouro" maxlength="255" name="Tomador.EnderecoExterior.Logradouro" type="text" value="">
                                <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.EnderecoExterior.Logradouro" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Número<span class="asterisco">*</span></span></label>
                                <input autocomplete="off" class="form-control" data-val="true" data-val-length="The field Número must be a string with a maximum length of 255." data-val-length-max="255" id="Tomador_EnderecoExterior_Numero" maxlength="255" name="Tomador.EnderecoExterior.Numero" type="text" value="">
                                <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.EnderecoExterior.Numero" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Complemento</span></label>
                                <input autocomplete="off" class="form-control" data-val="true" data-val-length="The field Complemento must be a string with a maximum length of 255." data-val-length-max="255" id="Tomador_EnderecoExterior_Complemento" maxlength="255" name="Tomador.EnderecoExterior.Complemento" type="text" value="">
                                <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.EnderecoExterior.Complemento" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Bairro<span class="asterisco">*</span></span></label>
                                <input autocomplete="off" class="form-control" data-val="true" data-val-length="The field Bairro must be a string with a maximum length of 255." data-val-length-max="255" id="Tomador_EnderecoExterior_Bairro" maxlength="255" name="Tomador.EnderecoExterior.Bairro" type="text" value="">
                                <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.EnderecoExterior.Bairro" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Cidade<span class="asterisco">*</span></span></label>
                                <input autocomplete="off" class="form-control" data-val="true" data-val-length="The field Cidade must be a string with a maximum length of 255." data-val-length-max="255" id="Tomador_EnderecoExterior_Cidade" maxlength="255" name="Tomador.EnderecoExterior.Cidade" type="text" value="">
                                <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.EnderecoExterior.Cidade" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Código de Endereçamento Postal<span class="asterisco">*</span></span></label>
                                <input autocomplete="off" class="form-control" data-val="true" data-val-length="The field Código de Endereçamento Postal must be a string with a maximum length of 11." data-val-length-max="11" id="Tomador_EnderecoExterior_CodigoEnderecamentoPostal" maxlength="11" name="Tomador.EnderecoExterior.CodigoEnderecamentoPostal" type="text" value="">
                                <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.EnderecoExterior.CodigoEnderecamentoPostal" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Estado, província ou região<span class="asterisco">*</span></span></label>
                                <input autocomplete="off" class="form-control" id="Tomador_EnderecoExterior_EstadoProvinciaRegiao" name="Tomador.EnderecoExterior.EstadoProvinciaRegiao" type="text" value="">
                                <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.EnderecoExterior.EstadoProvinciaRegiao" data-valmsg-replace="true"></span>
                            </div>
                        </div>

                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <input id="Tomador_EnderecoExterior_NomePais" name="Tomador.EnderecoExterior.NomePais" type="hidden" value="">
                                <label class="control-label"><span>País<span class="asterisco">*</span></span></label>
                                <select class="form-control form-chosen" id="Tomador_EnderecoExterior_CodigoPais" name="Tomador.EnderecoExterior.CodigoPais" style="display: none;"><option value="">Selecione...</option>
<option value="AF">Afeganistão																</option>
<option value="ZW">Zimbábue																	</option>
-> Outras opções de países eu removi para diminiuir o contexto
</select><div class="chosen-container chosen-container-single" style="width: 100%;" title="" id="Tomador_EnderecoExterior_CodigoPais_chosen"><a class="chosen-single" tabindex="-1"><span>Selecione...</span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off"></div><ul class="chosen-results"></ul></div></div>
                                <span class="field-validation-valid text-danger" data-valmsg-for="Tomador.EnderecoExterior.CodigoPais" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>


    </div>


    Tomador/Adquirente do Serviço
        Brasil e SEMPRE pedir o CPF e CNPJ caso eu já nao informar no inicio


Finalizando a primeira tela, passe para "Avançar"
    HTML:
        <button id="btnAvancar" type="submit" class="btn btn-lg btn-primary direita has-spin">
                <span>Avançar</span><img src="/EmissorNacional/img/btn-avancar.svg">
            </button>



Intermediário do Serviço: Precisa selecionar "Intermediário não informado" mesmo que você não tenha informado anteriormente (sistema nao lê sozinho) )


## DESTINATÁRIO DO SERVIÇO
 É um campo que não é necessário para nós, mas não dá pra selecionar nem sim nem não
    <span>Para fins de apuração do IBS/CBS, o destinatário é o próprio adquirente?<span class="asterisco" style="display: none;">*</span></span>


## Tela 2 - Serviço

### Local do Fornecimento/Prestação do Serviço
  Para selecionar onde o serviço foi realizado. Isso é importante por que pode mudar a tributação e possivelmente uma multa se for feito errado e um transtorno para pedir reembolso e reemitir no lugar correto. Sempre pergunte para o usuário

  HTML:
  <h2>Local do Fornecimento/Prestação do Serviço</h2>
  <div class="retratil" data-select2-id="select2-data-8-ru9b">
              <div class="row" data-select2-id="select2-data-7-67fw">
                  <div class="col-md-5">
                      <div class="form-group form-group-lg">
                          <label class="control-label"><span>País<span class="asterisco">*</span></span></label>
                          <select anterior="BR" class="form-control form-chosen" id="LocalPrestacao_CodigoPaisPrestacao" name="LocalPrestacao.CodigoPaisPrestacao" style="display: none;"><option value="">Selecione...</option>
  <option value="AF">Afeganistão																</option>
  => Lista de países oculta
  <option value="ZW">Zimbábue																	</option>
  </select><div class="chosen-container chosen-container-single" style="width: 100%;" title="" id="LocalPrestacao_CodigoPaisPrestacao_chosen"><a class="chosen-single" tabindex="-1"><span>Brasil</span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off"></div><ul class="chosen-results"></ul></div></div>
                          <span class="field-validation-valid text-danger" data-valmsg-for="LocalPrestacao.CodigoPaisPrestacao" data-valmsg-replace="true"></span>
                      </div>
                  </div>
                  <div class="col-md-7" data-select2-id="select2-data-6-hmue">
                      <div class="form-group form-group-lg" data-select2-id="select2-data-5-s6b5">
                          <label class="control-label"><span>Município<span class="asterisco">*</span></span></label>
                              <select id="LocalPrestacao_CodigoMunicipioPrestacao" name="LocalPrestacao.CodigoMunicipioPrestacao" data-select2-id="select2-data-LocalPrestacao_CodigoMunicipioPrestacao" tabindex="-1" class="select2-hidden-accessible" aria-hidden="true">
                              <option value="4104808" data-select2-id="select2-data-22-rpez">Cascavel/PR</option></select><span class="select2 select2-container select2-container--default select2-container--below" dir="ltr" data-select2-id="select2-data-1-0t2a" style="width: 22px;"><span class="selection"><span class="select2-selection select2-selection--single" role="combobox" aria-haspopup="true" aria-expanded="false" tabindex="0" aria-disabled="false" aria-labelledby="select2-LocalPrestacao_CodigoMunicipioPrestacao-container" aria-controls="select2-LocalPrestacao_CodigoMunicipioPrestacao-container"><span class="select2-selection__rendered" id="select2-LocalPrestacao_CodigoMunicipioPrestacao-container" role="textbox" aria-readonly="true" title="Cascavel/PR">Cascavel/PR</span><span class="select2-selection__arrow" role="presentation"><b role="presentation"></b></span></span></span><span class="dropdown-wrapper" aria-hidden="true"></span></span>
                          <span class="field-validation-valid text-danger" data-valmsg-for="LocalPrestacao.CodigoMunicipioPrestacao" data-valmsg-replace="true"></span>
                      </div>
                  </div>
              </div>
          </div>

          => Exemplo de escolha em Cascavel - PR
          Porém esse campo não é select, ele vai selecionar conforme a digitação:
            <input class="select2-search__field" type="search" tabindex="0" autocorrect="off" autocapitalize="none" spellcheck="false" role="searchbox" aria-autocomplete="list" autocomplete="off" aria-label="Search" aria-controls="select2-LocalPrestacao_CodigoMunicipioPrestacao-results">

### Serviço/Fornecimento Prestado
  Código de Tributação Nacional*
<span class="select2-selection__rendered" id="select2-ServicoPrestado_CodigoTributacaoNacional-container" role="textbox" aria-readonly="true" title="17.14.01 - Advocacia">17.14.01 - Advocacia</span>
  -> Ocultei outras áreas porque daria mais de mil linhas

  O serviço/fornecimento prestado é um caso de: imunidade, exportação de serviço ou não incidência do ISSQN?*
    Não
  <div class="form-group form-group-lg" style="padding-top: 10px;">
                  <label class="control-label"><span>O serviço/fornecimento prestado é um caso de: imunidade, exportação de serviço ou não incidência do ISSQN?<span class="asterisco">*</span></span></label>
                  <div class="radio-options">
                      <div class="radiobutton "><label><input id="ServicoPrestado_HaExportacaoImunidadeNaoIncidencia" name="ServicoPrestado.HaExportacaoImunidadeNaoIncidencia" type="radio" value="0">Não<span class="cr"><i class="cr-icon"></i></span></label></div>
                      <div class="radiobutton "><label><input id="ServicoPrestado_HaExportacaoImunidadeNaoIncidencia" name="ServicoPrestado.HaExportacaoImunidadeNaoIncidencia" type="radio" value="1">Sim<span class="cr"><i class="cr-icon"></i></span></label></div>
                  </div>
                  <span class="field-validation-valid text-danger" data-valmsg-for="ServicoPrestado.HaExportacaoImunidadeNaoIncidencia" data-valmsg-replace="true"></span>

              </div>

    -> QUando selecionar que o serviço/fornecimento prestado é um caso de imunidade, exportação de serviço ou não incidência do ISSQN?* NÃO
    vai aparecer já pré selecionado a cidade
    <div class="form-group form-group-lg">
                                <label class="control-label"><span>Município de incidência do ISSQN</span><a class="" data-content="Município para o qual o ISSQN deverá der recolhido com base no disposto no art. 3º, da Lei Complementar nº 116, de 31 de julho de 2003." data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                                <input class="form-control readonly" id="MunicipioIncidencia_Nome" name="MunicipioIncidencia.Nome" readonly="readonly" type="text" value="">
                                <span class="field-validation-valid text-danger" data-valmsg-for="MunicipioIncidencia.Nome" data-valmsg-replace="true"></span>
                            </div>

  #### Serviços Jurídicos:
  Opções:
    113011000 - Serviços de representação e consultoria jurídica criminal
    113012000 - Serviços de representação e consultoria jurídica em outras áreas do direito, exceto consultoria tributária
    113019000 - Serviços jurídicos não classificados em subposições anteriores
    113031000 - Serviços de consultoria tributária para pessoas jurídicas

    No nosso caso utilizaremos o 113012000 Serviços de representação e consultoria jurídica em outras áreas do direito, exceto consultoria tributária

  #### Descrição do Serviço/Fornecimento*:
  <div class="form-group form-group-lg">
                          <label class="control-label"><span>Descrição do Serviço/Fornecimento<span class="asterisco">*</span></span></label>
                          <div class="multilinhas"><textarea class="form-control" cols="20" data-val="true" data-val-length="The field Descrição do Serviço/Fornecimento must be a string with a maximum length of 2000." data-val-length-max="2000" id="ServicoPrestado_Descricao" maxlength="2000" name="ServicoPrestado.Descricao" rows="8"></textarea><p class="contador">Total de caracteres: <span>0</span> / 2000</p></div>
                          <span class="field-validation-valid text-danger" data-valmsg-for="ServicoPrestado.Descricao" data-valmsg-replace="true"></span>
                      </div>

Descrição Padrão: Serviços advocatícios


### Informações Complementares
<h2>Informações Complementares</h2>
<div class="retratil">
            <div class="row">
                <div class="col-md-12">
                    <div class="form-group form-group-lg">
                        <label class="control-label"><span>Número do documento de responsabilidade técnica</span></label>
                        <input class="form-control" data-val="true" data-val-length="The field Número do documento de responsabilidade técnica must be a string with a maximum length of 40." data-val-length-max="40" id="Complemento_NumeroRespTecnica" maxlength="40" name="Complemento.NumeroRespTecnica" type="text" value="">
                        <span class="field-validation-valid text-danger" data-valmsg-for="Complemento.NumeroRespTecnica" data-valmsg-replace="true"></span>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-md-12">
                    <div class="form-group form-group-lg">
                        <label class="control-label"><span>Documento de referência</span></label>
                        <div class="multilinhas"><textarea class="form-control" cols="20" data-val="true" data-val-length="The field Documento de referência must be a string with a maximum length of 255." data-val-length-max="255" id="Complemento_DocumentoReferencia" maxlength="255" name="Complemento.DocumentoReferencia" rows="2"></textarea></div>
                        <span class="field-validation-valid text-danger" data-valmsg-for="Complemento.DocumentoReferencia" data-valmsg-replace="true"></span>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-md-12">
                    <div class="form-group form-group-lg">
                        <label class="control-label"><span>Informações complementares</span></label>
                        <div class="multilinhas"><textarea class="form-control" cols="20" data-val="true" data-val-length="The field Informações complementares must be a string with a maximum length of 2000." data-val-length-max="2000" data-val-regex="Caracteres não permitidos (verifique caracteres especiais e/ou quebras de linha)." data-val-regex-pattern="[!-ÿ]{1}[ -ÿ]{0,}[!-ÿ]{1}|[!-ÿ]{1}" id="Complemento_InformacoesComplementares" maxlength="2000" name="Complemento.InformacoesComplementares" rows="8"></textarea><p class="contador">Total de caracteres: <span>0</span> / 2000</p></div>
                        <span class="field-validation-valid text-danger" data-valmsg-for="Complemento.InformacoesComplementares" data-valmsg-replace="true"></span>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-md-12">
                    <div class="form-group form-group-lg">
                        <label class="control-label"><span>Número do Pedido, Ordem de Compra, Ordem de Serviço ou Projeto que autorize a prestação do serviço/fornecimento em operações B2B</span></label>
                        <input class="form-control " data-val="true" data-val-length="The field Número do Pedido, Ordem de Compra, Ordem de Serviço ou Projeto que autorize a prestação do serviço/fornecimento em operações B2B must be a string with a maximum length of 60." data-val-length-max="60" id="Complemento_Pedido_NumeroPedido" maxlength="60" name="Complemento.Pedido.NumeroPedido" type="text" value="">
                        <span class="field-validation-valid text-danger" data-valmsg-for="Complemento.Pedido.NumeroPedido" data-valmsg-replace="true"></span>
                    </div>
                </div>
            </div>
            <div id="pnlItensPedido" style="display:none;">
                <input id="hdfIdr" type="hidden" value="REDACTED">
                <button id="btnIncluirItemPedido" type="button" class="btn btn-lg btn-info">
                    <img src="/EmissorNacional/img/btn-novo.svg"><span>Incluir Item</span>
                </button>
                <div class="lista" style="padding-top:10px;">

                </div>
                <span class="field-validation-valid text-danger" data-valmsg-for="Complemento.Pedido.ListaItemPedido" data-valmsg-replace="true"></span>
            </div>
        </div>


        <span>Avançar</span>

## Modal de Confirmação de ida e volta
Se você ir e voltar e preencher informações vai aparecer o seguinte modal:
<div class="jconfirm-box jconfirm-hilight-none jconfirm-type-default jconfirm-type-animated" role="dialog" aria-labelledby="jconfirm-box39012" tabindex="-1" style="transition-duration: 0.4s; transition-timing-function: cubic-bezier(0.36, 0.55, 0.19, 1); transition-property: all, margin;"><div class="jconfirm-closeIcon" style="display: none;">×</div><div class="jconfirm-title-c"><span class="jconfirm-icon-c"><i class="fa fa-warning"></i></span><span class="jconfirm-title">Confirmação</span></div><div class="jconfirm-content-pane no-scroll" style="transition-duration: 0.4s; transition-timing-function: cubic-bezier(0.36, 0.55, 0.19, 1); height: 45.6875px; max-height: 501.36px;"><div class="jconfirm-content" id="jconfirm-box39012"><div>Os dados já informados para os passos subsequentes serão perdidos. Deseja continuar?</div></div></div><div class="jconfirm-buttons"><button type="button" class="btn btn-blue">Sim</button><button type="button" class="btn btn-default">Não</button></div><div class="jconfirm-clear"></div></div>

## Página 3 - Valores

### Valores do Fornecimento/Serviço Prestado
HTML:
  <h2>Valores do Fornecimento/Serviço Prestado</h2>
  <div class="retratil">
              <div class="row">
                  <div class="col-md-3">
                      <div class="form-group form-group-lg">
                          <label class="control-label"><span>Valor da operação/serviço prestado<span class="asterisco">*</span></span><a class="" data-content="Valor total cobrado pela operação/serviço prestado." data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                          <div class="input-group"><span class="input-group-addon sem-borda-direita ">R$</span><input class="form-control monetario sem-borda-esquerda aceita-zero" data-val="true" data-val-number="O campo Valor da operação/serviço prestado deve ser um número." id="Valores_ValorServico" inputmode="numeric" maxlength="22" name="Valores.ValorServico" type="text" value=""></div>
                          <span class="field-validation-valid text-danger" data-valmsg-for="Valores.ValorServico" data-valmsg-replace="true"></span>
                      </div>
                  </div>
                  <div class="col-md-3">
                      <div class="form-group form-group-lg">
                          <label class="control-label"><span>Valor recebido pelo intermediário</span><a class="" data-content="Valor total recebido pelo intermediário." data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                          <div class="input-group"><span class="input-group-addon sem-borda-direita blocked">R$</span><input class="form-control monetario sem-borda-esquerda aceita-zero" data-val="true" data-val-number="O campo Valor recebido pelo intermediário deve ser um número." id="Valores_ValorRecebidoIntermediario" inputmode="numeric" maxlength="22" name="Valores.ValorRecebidoIntermediario" readonly="readonly" type="text" value=""></div>
                          <span class="field-validation-valid text-danger" data-valmsg-for="Valores.ValorRecebidoIntermediario" data-valmsg-replace="true"></span>
                      </div>
                  </div>
                  <div class="col-md-3">
                      <div class="form-group form-group-lg">
                          <label class="control-label"><span>Desconto incondicionado</span><a class="" data-content="Desconto oferecido sem que haja necessidade de alguma condição seja cumprida para obtenção do desconto. O desconto incondicionado, concedido por vontade do prestador sem qualquer imposição, reduzirá o valor do serviço prestado." data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                          <div class="input-group"><span class="input-group-addon sem-borda-direita blocked">R$</span><input class="form-control monetario" data-val="true" data-val-number="O campo Desconto incondicionado deve ser um número." id="Valores_ValorDescontoIncondicionado" inputmode="numeric" maxlength="22" name="Valores.ValorDescontoIncondicionado" readonly="readonly" type="text" value=""></div>
                          <span class="field-validation-valid text-danger" data-valmsg-for="Valores.ValorDescontoIncondicionado" data-valmsg-replace="true"></span>
                      </div>
                  </div>
                  <div class="col-md-3">
                      <div class="form-group form-group-lg">
                          <label class="control-label"><span>Desconto condicionado</span><a class="" data-content="Desconto oferecido desde que alguma condição seja cumprida para obtenção do desconto. O desconto condicionado, depende de alguma condição posterior à emissão da NFS-e. A base de cálculo não é reduzida pelo desconto condicionado." data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                          <div class="input-group"><span class="input-group-addon sem-borda-direita blocked">R$</span><input class="form-control monetario" data-val="true" data-val-number="O campo Desconto condicionado deve ser um número." id="Valores_ValorDescontoCondicionado" inputmode="numeric" maxlength="22" name="Valores.ValorDescontoCondicionado" readonly="readonly" type="text" value=""></div>
                          <span class="field-validation-valid text-danger" data-valmsg-for="Valores.ValorDescontoCondicionado" data-valmsg-replace="true"></span>
                      </div>
                  </div>
              </div>
          </div>


  ### Tributação Municipal
  Já pré selecionados:
    Tributação do ISSQN sobre o serviço prestado
      Operação Tributável

    Regime Especial de Tributação*
      Nenhum

  A exigibilidade do recolhimento do ISSQN devido nesta operação está suspensa?*
    Não

  Há retenção do ISSQN pelo Tomador ou pelo Intermediário?*
    Não

  Este serviço prestado está amparado por algum benefício municipal?*
    Não



  <div class="retratil">
              <div class="row">
                  <div class="col-sm-12 col-md-6">
                      <div class="form-group form-group-lg">
                          <label class="control-label"><span>Tributação do ISSQN sobre o serviço prestado</span></label>
                          <select class="form-control form-chosen" id="ISSQN_TributacaoISSQN" name="ISSQN.TributacaoISSQN" readonly="readonly" style="display: none;"><option value="">Selecione...</option>
  <option selected="selected" value="1">Operação Tributável</option>
  <option value="2">Imunidade</option>
  <option value="3">Exportação de Serviço</option>
  <option value="4">Não incidência</option>
  </select><div class="chosen-container chosen-container-single chosen-container-single-nosearch chosen-disabled" style="width: 100%;" title="" id="ISSQN_TributacaoISSQN_chosen"><a class="chosen-single" tabindex="-1"><span>Operação Tributável</span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off" readonly="" disabled=""></div><ul class="chosen-results"></ul></div></div>
                          <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.TributacaoISSQN" data-valmsg-replace="true"></span>
                      </div>
                  </div>
                  <div class="col-sm-12 col-md-6">
                      <div class="form-group form-group-lg">
                          <label class="control-label"><span>Regime Especial de Tributação<span class="asterisco">*</span></span><a class="" data-content="Regime de Tributração diferenciado não necessariamente relacionado ao valor do serviço" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                          <select class="form-control form-chosen" id="ISSQN_RegimeEspecial" name="ISSQN.RegimeEspecial" readonly="readonly" style="display: none;"><option value="">Selecione...</option>
  <option selected="selected" value="0">Nenhum</option>
  </select><div class="chosen-container chosen-container-single chosen-container-single-nosearch chosen-disabled" style="width: 100%;" title="" id="ISSQN_RegimeEspecial_chosen"><a class="chosen-single" tabindex="-1"><span>Nenhum</span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off" readonly="" disabled=""></div><ul class="chosen-results"></ul></div></div>
                          <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.RegimeEspecial" data-valmsg-replace="true"></span>
                      </div>
                  </div>
              </div>

              <div id="pnlOperacaoTributavel">
                  <hr>
                  <div class="form-group form-group-lg" style="padding-top: 10px;">
                      <label class="control-label"><span>A exigibilidade do recolhimento do ISSQN devido nesta operação está suspensa?<span class="asterisco">*</span></span></label>
                      <div class="radio-options">
  <input value="NAO" id="ISSQN_HaSuspensao" name="ISSQN.HaSuspensao" type="hidden">                        <div class="inline-block">
                              <div class="radiobutton "><label><input checked="checked" disabled="true" id="ISSQN_HaSuspensao" name="ISSQN.HaSuspensao" type="radio" value="0">Não<span class="cr"><i class="cr-icon"></i></span></label></div>
                          </div>
                          <div>
                              <div class="radiobutton "><label><input disabled="true" id="ISSQN_HaSuspensao" name="ISSQN.HaSuspensao" type="radio" value="1">Sim<span class="cr"><i class="cr-icon"></i></span></label></div>
                          </div>
                      </div>
                      <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.HaSuspensao" data-valmsg-replace="true"></span>
                  </div>
                  <div id="pnlSuspensao" class="row" style="display:none;">
                      <div class="col-md-6">
                          <div class="form-group form-group-lg">
                              <label class="control-label"><span>Tipo de suspensão<span class="asterisco">*</span></span></label>
                              <select class="form-control form-chosen" id="ISSQN_TipoSuspensaoISSQN" name="ISSQN.TipoSuspensaoISSQN" style="display: none;"><option value="">Selecione...</option>
  <option value="1">Exigibilidade Suspensa por decisão judicial</option>
  <option value="2">Exigibilidade Suspensa por processo administrativo</option>
  </select><div class="chosen-container chosen-container-single chosen-container-single-nosearch" style="width: 100%;" title="" id="ISSQN_TipoSuspensaoISSQN_chosen"><a class="chosen-single" tabindex="-1"><span>Selecione...</span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off" readonly=""></div><ul class="chosen-results"></ul></div></div>
                              <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.TipoSuspensaoISSQN" data-valmsg-replace="true"></span>
                          </div>
                      </div>
                      <div class="col-md-6">
                          <div class="form-group form-group-lg">
                              <label class="control-label"><span>Número do processo<span class="asterisco">*</span></span></label>
                              <input class="form-control num30pos" data-val="true" data-val-length="The field Número do processo must be a string with a maximum length of 30." data-val-length-max="30" id="ISSQN_NumeroProcesso" maxlength="30" name="ISSQN.NumeroProcesso" type="text" value="">
                              <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.NumeroProcesso" data-valmsg-replace="true"></span>
                          </div>
                      </div>
                  </div>

                  <hr>

                  <div class="form-group form-group-lg" style="padding-top: 10px;">
                      <label class="control-label"><span>Há retenção do ISSQN pelo Tomador ou pelo Intermediário?<span class="asterisco">*</span></span></label>
                          <div id="pnlRetencaoMensagem" class="bd-callout bd-callout-info" style="display:none;">

                          </div>
                      <div class="radio-options">
                          <div class="inline-block">
                              <div class="radiobutton "><label><input id="ISSQN_HaRetencao" name="ISSQN.HaRetencao" type="radio" value="0">Não<span class="cr"><i class="cr-icon"></i></span></label></div>
                          </div>
                          <div>
                              <div class="radiobutton "><label><input id="ISSQN_HaRetencao" name="ISSQN.HaRetencao" type="radio" value="1">Sim<span class="cr"><i class="cr-icon"></i></span></label></div>
                          </div>
                      </div>
                      <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.HaRetencao" data-valmsg-replace="true"></span>
                  </div>
                  <div id="pnlRetencao" style="display:none;">
                          <div class="form-group form-group-lg" style="padding-top: 10px;">
                              <label class="control-label"><span>Informe abaixo por quem o imposto será retido<span class="asterisco">*</span></span></label>
                              <div class="radio-options">
                                  <div class="inline-block">
                                      <div class="radiobutton "><label><input id="ISSQN_TipoRetencao" name="ISSQN.TipoRetencao" type="radio" value="2">Retido pelo Tomador<span class="cr"><i class="cr-icon"></i></span></label></div>
                                      <span style="padding-right: 18px">|</span>
                                      <span id="spnTomador" style="padding-right: 15px">
                                          000.000.000-00 - BRUNO PELLIZZETTI
                                      </span>
                                  </div>
                                  <div class="inline-block">
                                      <div class="radiobutton "><label><input id="ISSQN_TipoRetencao" name="ISSQN.TipoRetencao" type="radio" value="3">Retido pelo Intermediário<span class="cr"><i class="cr-icon"></i></span></label></div>
                                      <span style="padding-right: 18px">|</span>
                                      <span id="spnIntermediario" style="padding-right: 15px">
                                          Não informado
                                      </span>
                                  </div>
                              </div>
                              <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.TipoRetencao" data-valmsg-replace="true"></span>
                          </div>

                          <div id="pnlComandosPessoas" style="margin-bottom:15px;">
                                  <button type="button" class="btn btn-lg btn-info btnAlterarPessoa" data-idr="REDACTED" data-tipopessoa="2">
                                      <img src="/EmissorNacional/img/btn-editar.svg"> Editar Tomador
                                  </button>
                                                              <button type="button" class="btn btn-lg btn-info btnAlterarPessoa" data-idr="REDACTED" data-tipopessoa="3">
                                      <img src="/EmissorNacional/img/btn-novo.svg"> Incluir Intermediário
                                  </button>
                          </div>
                  </div>

                  <hr>

                  <div id="pnlAliquotaInformada" style="display:none;">
                          <div id="pnlMsgAliquotaParaSNObrigatoria" class="bd-callout bd-callout-info">
                              Para o prestador de serviço ME/EPP com apuração do ISSQN pelo simples nacional, é obrigatório informar alíquota quando há
                              indicação de retenção do ISSQN. Neste caso é permitido informar alíquota mínima de 1,8%.
                          </div>
                      <div class="row">
                          <div class="col-md-3">
                              <div class="form-group form-group-lg" style="padding-top: 10px;">
                                  <label class="control-label"><span>Informe o valor da alíquota<span class="asterisco">*</span></span></label>
                                  <div class="input-group"><input class="form-control percentual" data-val="true" data-val-number="O campo Informe o valor da alíquota deve ser um número." id="ISSQN_AliquotaInformada" maxlength="6" name="ISSQN.AliquotaInformada" type="text" value=""><span class="input-group-addon sem-borda-esquerda">%</span></div>
                                  <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.AliquotaInformada" data-valmsg-replace="true"></span>
                              </div>
                          </div>
                      </div>
                      <hr>
                  </div>

                  <div class="form-group form-group-lg" style="padding-top: 10px;">
                      <label class="control-label"><span>Este serviço prestado está amparado por algum benefício municipal?<span class="asterisco">*</span></span></label>
                      <div class="radio-options">

  <input value="NAO" id="ISSQN_HaBeneficioMunicipal" name="ISSQN.HaBeneficioMunicipal" type="hidden">                        <div class="inline-block">

                              <div class="radiobutton "><label><input checked="checked" disabled="true" id="ISSQN_HaBeneficioMunicipal" name="ISSQN.HaBeneficioMunicipal" type="radio" value="0">Não<span class="cr"><i class="cr-icon"></i></span></label></div>
                          </div>
                          <div>

                              <div class="radiobutton "><label><input disabled="true" id="ISSQN_HaBeneficioMunicipal" name="ISSQN.HaBeneficioMunicipal" type="radio" value="1">Sim<span class="cr"><i class="cr-icon"></i></span></label></div>
                          </div>
                      </div>
                      <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.HaBeneficioMunicipal" data-valmsg-replace="true"></span>
                  </div>
                  <div id="pnlBeneficioMunicipal" style="display:none;">
                      <div class="row">
                          <div class="col-md-12">
                              <div class="form-group form-group-lg">
                                  <label class="control-label"><span>Identificação do Benefício Municipal (BM)<span class="asterisco">*</span></span><a class="" data-content="O identificador do benefício municipal consiste em um código numérico de 14 posições gerado pelo Sistema Nacional da NFS-e para identificar unicamente o benefício de um determinado município. Em caso de dúvidas sobre o preenchimento desta informação, entre em contato com a administração do município de incidência indicado." data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
  <select class="form-control form-chosen" data-val="true" data-val-length="The field Identificação do Benefício Municipal (BM) must be a string with a maximum length of 200." data-val-length-max="200" id="ISSQN_IdBM" name="ISSQN.IdBM" style="display: none;"><option value=""></option>
  </select><div class="chosen-container chosen-container-single chosen-container-single-nosearch" style="width: 100%;" title="" id="ISSQN_IdBM_chosen"><a class="chosen-single chosen-default" tabindex="-1"><span></span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off" readonly=""></div><ul class="chosen-results"></ul></div></div>                                <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.IdBM" data-valmsg-replace="true"></span>
                              </div>
                          </div>
                      </div>
                      <div id="pnlBeneficioMunicipalValor" style="display:none;">
                              <div class="bd-callout bd-callout-info">
                                  O valor monetário a ser informado para redução da BC do ISSQN tem previsão legal pelo benefício municipal selecionado acima.<br>
                                  Este valor deve ser inferior a R$ <span id="ISSQN_spanBaseDeCalculo"></span>, que é o valor da BC do ISSQN calculada até o momento.
                              </div>
                          <div class="row">
                              <div class="col-md-4">
                                  <div class="form-group form-group-lg">
                                      <input data-val="true" data-val-required="The ValorMonetarioReducaoBCObrigatorio field is required." id="ISSQN_ValorMonetarioReducaoBCObrigatorio" name="ISSQN.ValorMonetarioReducaoBCObrigatorio" type="hidden" value="False">
                                      <label class="control-label"><span>Valor para redução da BC<span class="asterisco">*</span></span></label>
                                      <div class="input-group"><span class="input-group-addon sem-borda-direita ">R$</span><input class="form-control monetario" data-val="true" data-val-number="O campo Valor para redução da BC deve ser um número." id="ISSQN_ValorMonetarioReducaoBC" inputmode="numeric" maxlength="22" name="ISSQN.ValorMonetarioReducaoBC" type="text" value=""></div>
                                      <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.ValorMonetarioReducaoBC" data-valmsg-replace="true"></span>
                                  </div>
                              </div>
                          </div>
                      </div>
                      <div id="pnlBeneficioMunicipalPercentual" style="display:none;">
                          <div class="bd-callout bd-callout-info">
                              O percentual a ser informado para redução da base de cálculo do ISSQN tem previsão legal pelo benefício municipal selecionado acima.<br>
                              Este percentual deve ser superior a 0% e inferior ou igual a <span id="ISSQN_spanReducaoBC"></span>%, conforme indicado pelo município de incidência do ISSQN.
                          </div>
                          <div class="row">
                              <div class="col-md-4">
                                  <div class="form-group form-group-lg">
                                      <input data-val="true" data-val-required="The ValorPercentualReducaoBCObrigatorio field is required." id="ISSQN_ValorPercentualReducaoBCObrigatorio" name="ISSQN.ValorPercentualReducaoBCObrigatorio" type="hidden" value="False">
                                      <label class="control-label"><span>Percentual para redução da BC<span class="asterisco">*</span></span></label>
                                      <div class="input-group"><input class="form-control percentual" data-val="true" data-val-number="O campo Percentual para redução da BC deve ser um número." id="ISSQN_ValorPercentualReducaoBC" maxlength="6" name="ISSQN.ValorPercentualReducaoBC" type="text" value=""><span class="input-group-addon sem-borda-esquerda ">%</span></div>
                                      <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.ValorPercentualReducaoBC" data-valmsg-replace="true"></span>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>

                  <hr>

                  <div class="form-group form-group-lg" style="padding-top: 10px;">
                      <label class="control-label"><span>Será aplicado algum tipo de Dedução/Redução à base de cálculo do ISSQN?<span class="asterisco">*</span></span></label>
                          <div class="bd-callout bd-callout-info">
                              Na data de competência informada, o município de incidência definido para esta NFS-e não permite nenhum tipo de redução da base de cálculo do ISSQN.
                          </div>
  <input value="NAO" id="ISSQN_HaDeducaoReducao" name="ISSQN.HaDeducaoReducao" type="hidden">                    <div class="radio-options">

  <input value="NAO" id="ISSQN_HaDeducaoReducao" name="ISSQN.HaDeducaoReducao" type="hidden">

                      </div>
                      <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.HaDeducaoReducao" data-valmsg-replace="true"></span>
                  </div>
                  <div id="pnlDeducaoReducao" style="display:none;">
                      <input type="hidden" name="DeducaoReducao.TipoDeducaoReducaoObrigatorio" id="DeducaoReducao_TipoDeducaoReducaoObrigatorio" value="NAO">

                      <div class="form-group form-group-lg">
                          <label class="control-label"><span>Selecione abaixo um dos tipos disponíveis<span class="asterisco">*</span></span></label>
                          <div class="radio-options">
                                                                                  </div>
                          <span class="field-validation-valid text-danger" data-valmsg-for="DeducaoReducao.TipoDeducaoReducao" data-valmsg-replace="true"></span>
                      </div>
                      <div id="pnlDeducaoValor" style="display:none;">
                          <div class="row">
                              <div class="col-md-3">
                                  <div class="form-group form-group-lg">
                                      <label class="control-label"><span>Valor<span class="asterisco">*</span></span><a class="" data-content="Parte do valor do documento apto a ser utilizado como dedução" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                                      <div class="input-group"><span class="input-group-addon sem-borda-direita ">R$</span><input class="form-control monetario" data-val="true" data-val-number="O campo Valor deve ser um número." id="DeducaoReducao_ValorMonetario" inputmode="numeric" maxlength="22" name="DeducaoReducao.ValorMonetario" type="text" value=""></div>
                                      <span class="field-validation-valid text-danger" data-valmsg-for="DeducaoReducao.ValorMonetario" data-valmsg-replace="true"></span>
                                  </div>
                              </div>
                          </div>
                      </div>
                      <div id="pnlDeducaoPercentual" style="display:none;">
                          <div class="row">
                              <div class="col-md-3">
                                  <div class="form-group form-group-lg">
                                      <label class="control-label"><span>Percentual<span class="asterisco">*</span></span><a class="" data-content="Percentual do valor do documento apto a ser utilizado como dedução" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                                      <div class="input-group"><input class="form-control percentual" data-val="true" data-val-number="O campo Percentual deve ser um número." id="DeducaoReducao_ValorPercentual" maxlength="6" name="DeducaoReducao.ValorPercentual" type="text" value=""><span class="input-group-addon sem-borda-esquerda ">%</span></div>
                                      <span class="field-validation-valid text-danger" data-valmsg-for="DeducaoReducao.ValorPercentual" data-valmsg-replace="true"></span>
                                  </div>
                              </div>
                              <div class="col-md-3">
                                  <div class="form-group form-group-lg">
                                      <label class="control-label"><span>Valor Calculado</span><a class="" data-content="Valor monetário calculado a partir do percentual informado" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                                      <div class="input-group"><span class="input-group-addon sem-borda-direita blocked">R$</span><input class="form-control monetario" data-val="true" data-val-number="O campo Valor Calculado deve ser um número." id="DeducaoReducao_ValorCalculado" inputmode="numeric" maxlength="22" name="DeducaoReducao.ValorCalculado" readonly="readonly" type="text" value=""></div>
                                  </div>
                              </div>
                          </div>
                      </div>
                      <div id="pnlDeducaoDocumentos" style="display:none;">
                          <input id="hdfIdr" type="hidden" value="REDACTED">
                          <div class="bd-callout bd-callout-info">
                              Podem ser informados os seguintes documentos: NFS-e, NF-e, Outras NFS-e, NF/NFS (modelos não eletrônicos),
                              Outros Documentos Fiscais e Outros Documentos.
                          </div>
                          <button id="btnIncluirDocumentoDeducao" type="button" class="btn btn-lg btn-info">
                              <img src="/EmissorNacional/img/btn-novo.svg"><span>Incluir Documento</span>
                          </button>
                          <div class="lista" style="padding-top:10px;">

                          </div>
                          <span class="field-validation-valid text-danger" data-valmsg-for="DeducaoReducao.Documentos" data-valmsg-replace="true"></span>
                      </div>
                  </div>

                  <hr>

                  <div id="pnlTribMunValores" style="padding-top: 10px;">
                      <div class="row">
                          <div class="col-md-4">
                              <div class="form-group form-group-lg">
                                  <label class="control-label"><span>Alíquota</span><a class="" data-content="Valor percentual informado na tela &quot;Serviço&quot; para o cálculo do ISSQN" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                                  <div class="input-group"><input class="form-control percentual" data-val="true" data-val-number="O campo Alíquota deve ser um número." id="ISSQN_Aliquota" maxlength="6" name="ISSQN.Aliquota" placeholder="-" readonly="readonly" type="text" value=""><span class="input-group-addon sem-borda-esquerda blocked">%</span></div>
                                  <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.Aliquota" data-valmsg-replace="true"></span>
                              </div>
                          </div>
                          <div class="col-md-4">
                              <div class="form-group form-group-lg" style="display: block /*none*/;">
                                  <label class="control-label"><span>BC ISSQN</span><a class="" data-content="Base de Cálculo = Valor total do serviço - Valor Total das Deduções - Valor do Desconto Incondicionado" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                                  <div class="input-group"><span class="input-group-addon sem-borda-direita blocked">R$</span><input class="form-control monetario" data-val="true" data-val-number="O campo BC ISSQN deve ser um número." id="ISSQN_BaseDeCalculo" inputmode="numeric" maxlength="22" name="ISSQN.BaseDeCalculo" placeholder="-" readonly="readonly" type="text" value=""></div>
                                  <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.BaseDeCalculo" data-valmsg-replace="true"></span>
                              </div>
                          </div>
                          <div class="col-md-4">
                              <div class="form-group form-group-lg" style="display: block /*none*/;">
                                  <label class="control-label"><span>Valor ISSQN</span><a class="" data-content="Valor do imposto a ser recolhido para pagamento ao município" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                                  <div class="input-group"><span class="input-group-addon sem-borda-direita blocked">R$</span><input class="form-control monetario" data-val="true" data-val-number="O campo Valor ISSQN deve ser um número." id="ISSQN_Valor" inputmode="numeric" maxlength="22" name="ISSQN.Valor" placeholder="-" readonly="readonly" type="text" value=""></div>
                                  <span class="field-validation-valid text-danger" data-valmsg-for="ISSQN.Valor" data-valmsg-replace="true"></span>
                              </div>
                          </div>
                      </div>

                  </div>

              </div>
          </div>


    ### Tributação Federal
    -> PENDENTE

  ### IBS / CBS
    - > PULAR

    <div id="pnlValorIBSCBS" class="pnlCollapse">
            <h2>IBS/CBS</h2>
            <div class="retratil">
                <div class="bd-callout bd-callout-info">
                    Selecione os códigos de Situação e Classificação Tributária apropriados para o IBS/CBS.
                </div>

                <div class="row">
                    <div class="col-md-12">
                        <div class="form-group form-group-lg">
                            <label class="control-label"><span>Código de Situação Tributária</span><a class="" data-content="Para emissões com IBS/CBS destacado as informações referentes ao Código de Situação Tributária (CST) devem ser preenchidas." data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                            <select class="form-control form-chosen" id="ValorTributos_CodigoSituacaoTributaria" name="ValorTributos.CodigoSituacaoTributaria" readonly="readonly" style="display: none;"><option value=""></option>
    <option value=""></option>
    </select><div class="chosen-container chosen-container-single chosen-container-single-nosearch chosen-disabled" style="width: 100%;" title="" id="ValorTributos_CodigoSituacaoTributaria_chosen"><a class="chosen-single chosen-default" tabindex="-1"><span></span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off" readonly="" disabled=""></div><ul class="chosen-results"></ul></div></div>
                            <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.CodigoSituacaoTributaria" data-valmsg-replace="true"></span>
                        </div>
                    </div>
                </div>

                <div class="row">
                    <div class="col-md-12">
                        <div class="form-group form-group-lg">
                            <label class="control-label"><span>Código de Classificação Tributária</span><a class="" data-content="Para emissões com IBS/CBS destacado as informações referentes ao Código de Classificação Tributária (cClassTrib) devem ser preenchidas." data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                            <select class="form-control form-chosen" id="ValorTributos_CodigoClassificacaoTributaria" name="ValorTributos.CodigoClassificacaoTributaria" readonly="readonly" style="display: none;"><option value=""></option>
    <option value=""></option>
    </select><div class="chosen-container chosen-container-single chosen-container-single-nosearch chosen-disabled" style="width: 100%;" title="" id="ValorTributos_CodigoClassificacaoTributaria_chosen"><a class="chosen-single chosen-default" tabindex="-1"><span></span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off" readonly="" disabled=""></div><ul class="chosen-results"></ul></div></div>
                            <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.CodigoClassificacaoTributaria" data-valmsg-replace="true"></span>
                        </div>
                    </div>
                </div>

                <div id="pnlValorIBSCBS_ExigeGrupoTributacaoRegular" style="display: none;">
                    <div class="row">
                        <div class="col-md-12">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Código de Situação Tributária Regular<span class="asterisco">*</span></span></label>
                                <select class="form-control form-chosen" id="ValorTributos_InfoTributacaoRegular_CodigoSituacaoTributariaRegular" name="ValorTributos.InfoTributacaoRegular.CodigoSituacaoTributariaRegular" readonly="readonly" selected="selected" style="display: none;"><option value=""></option>
    <option value=""></option>
    </select><div class="chosen-container chosen-container-single chosen-container-single-nosearch chosen-disabled" style="width: 100%;" title="" id="ValorTributos_InfoTributacaoRegular_CodigoSituacaoTributariaRegular_chosen"><a class="chosen-single chosen-default" tabindex="-1"><span></span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off" readonly="" disabled=""></div><ul class="chosen-results"></ul></div></div>
                                <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.InfoTributacaoRegular.CodigoSituacaoTributariaRegular" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-12">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Código de Classificação Tributária Regular<span class="asterisco">*</span></span></label>
                                <select class="form-control form-chosen" id="ValorTributos_InfoTributacaoRegular_CodigoClassificacaoTributariaRegular" name="ValorTributos.InfoTributacaoRegular.CodigoClassificacaoTributariaRegular" readonly="readonly" selected="selected" style="display: none;"><option value=""></option>
    <option value=""></option>
    </select><div class="chosen-container chosen-container-single chosen-container-single-nosearch chosen-disabled" style="width: 100%;" title="" id="ValorTributos_InfoTributacaoRegular_CodigoClassificacaoTributariaRegular_chosen"><a class="chosen-single chosen-default" tabindex="-1"><span></span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off" readonly="" disabled=""></div><ul class="chosen-results"></ul></div></div>
                                <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.InfoTributacaoRegular.CodigoClassificacaoTributariaRegular" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="pnlValorIBSCBS_PermiteDiferimento" style="display: none;">
                    <div class="row">
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Percentual de Diferimento Municipal</span></label>
                                <div class="input-group"><input class="form-control percentual" data-val="true" data-val-number="O campo PercentualDiferimentoMunicipal deve ser um número." id="ValorTributos_InfoDiferimento_PercentualDiferimentoMunicipal" maxlength="6" name="ValorTributos.InfoDiferimento.PercentualDiferimentoMunicipal" readonly="readonly" type="text" value=""><span class="input-group-addon sem-borda-esquerda blocked">%</span></div>
                                <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.InfoDiferimento.PercentualDiferimentoMunicipal" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Percentual de Diferimento Estadual</span></label>
                                <div class="input-group"><input class="form-control percentual" data-val="true" data-val-number="O campo PercentualDiferimentoEstadual deve ser um número." id="ValorTributos_InfoDiferimento_PercentualDiferimentoEstadual" maxlength="6" name="ValorTributos.InfoDiferimento.PercentualDiferimentoEstadual" readonly="readonly" type="text" value=""><span class="input-group-addon sem-borda-esquerda blocked">%</span></div>
                                <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.InfoDiferimento.PercentualDiferimentoEstadual" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Percentual de Diferimento CBS</span></label>
                                <div class="input-group"><input class="form-control percentual" data-val="true" data-val-number="O campo PercentualDiferimentoCBS deve ser um número." id="ValorTributos_InfoDiferimento_PercentualDiferimentoCBS" maxlength="6" name="ValorTributos.InfoDiferimento.PercentualDiferimentoCBS" readonly="readonly" type="text" value=""><span class="input-group-addon sem-borda-esquerda blocked">%</span></div>
                                <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.InfoDiferimento.PercentualDiferimentoCBS" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="pnlValorIBSCBS_PossibilidadeCreditoPresumido" style="display: none;">
                    <div class="row">
                        <div class="col-md-12">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Código de Crédito Presumido<span class="asterisco">*</span></span></label>
                                <select class="form-control form-chosen" id="ValorTributos_CodigoCreditoPresumido" name="ValorTributos.CodigoCreditoPresumido" readonly="readonly" selected="selected" style="display: none;"><option value="">Selecione...</option>
    <option value="1">01 - Aquisição de bens e serviços de produtor rural e produtor rural integrado não contribuinte, observado o art. 168 da Lei Complementar nº 214, de 2025</option>
    <option value="2">02 - Aquisição de serviço de transportador autônomo de carga pessoa física não contribuinte, observado o art. 169 da Lei Complementar nº 214, de 2025</option>
    <option value="3">03 - Aquisição de resíduos e demais materiais destinados à reciclagem, reutilização ou logística reversa adquiridos de pessoa física, cooperativa ou outra forma de organização popular, observado o art. 170 da Lei Complementar nº 214, de 2025</option>
    <option value="4">04 - Aquisição de bens móveis usados de pessoa física não contribuinte para revenda, observado o art. 171 da Lei Complementar nº 214, de 2025</option>
    <option value="5">05 - Regime automotivo, observado o art. 311 da Lei Complementar nº 214, de 2025</option>
    <option value="6">06 - Regime automotivo, observado o art. 312 da Lei Complementar nº 214, de 2025</option>
    <option value="7">07 - Aquisição por contribuinte na Zona Franca de Manaus, observado o art. 444 da Lei Complementar nº 214, de 2025</option>
    <option value="8">08 - Aquisição por contribuinte na Zona Franca de Manaus, observado o art. 447 da Lei Complementar nº 214, de 2025</option>
    <option value="9">09 - Aquisição por contribuinte na Zona Franca de Manaus, observado o art. 449 da Lei Complementar nº 214, de 2025</option>
    <option value="10">10 - Aquisição por contribuinte na Zona Franca de Manaus, observado o art. 450 da Lei Complementar nº 214, de 2025</option>
    <option value="11">11 - Aquisição por contribuinte na Área de Livre Comércio, observado o art. 462 da Lei Complementar nº 214, de 2025</option>
    <option value="12">12 - Aquisição por contribuinte na Área de Livre Comércio, observado o art. 465 da Lei Complementar nº 214, de 2025</option>
    <option value="13">13 - Aquisição pela indústria na Área de Livre Comércio, observado o art. 467 da Lei Complementar nº 214, de 2025</option>
    </select><div class="chosen-container chosen-container-single chosen-disabled" style="width: 100%;" title="" id="ValorTributos_CodigoCreditoPresumido_chosen"><a class="chosen-single" tabindex="-1"><span>Selecione...</span><div><b></b></div></a><div class="chosen-drop"><div class="chosen-search"><input type="text" autocomplete="off" disabled=""></div><ul class="chosen-results"></ul></div></div>
                                <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.CodigoCreditoPresumido" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="pnlReembolsoRepasseRessarcimento">
                    <div class="bd-callout bd-callout-info">
                        Documentos referenciados nos casos de reembolso, repasse e ressarcimento que serão considerados na base de cálculo do IBS/CBS.<br>
                        Podem ser informados os seguintes documentos: NFS-e, NF-e, CT-e, Outros Documentos Fiscais e Outros Documentos.
                    </div>
                    <button id="btnIncluirReembolsoRepasseRessarcimento" type="button" class="btn btn-lg btn-info" disabled="disabled">
                        <img src="/EmissorNacional/img/btn-novo.svg"><span>Incluir Documento</span>
                    </button>
                    <div class="lista" style="padding-top:10px;">

                    </div>
                    <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.InfoReembolso.Documentos" data-valmsg-replace="true"></span>
                </div>

            </div>
        </div>


### VALOR APROXIMADO DOS TRIBUTOS
<h2>Valor aproximado dos tributos</h2>
"Informar alíquota do Simples Nacional"
  -> Usuário vai ter que informar.
    -> Alíquota: 9%
    <div class="retratil">
                <div class="radiobutton "><label><input id="ValorTributos_TipoValorTributos" name="ValorTributos.TipoValorTributos" type="radio" value="1">Preencher os valores monetários em cada NFS-e emitida<span class="cr"><i class="cr-icon"></i></span></label></div>
                <div id="pnlValoresMonetarios" style="display:none;">
                    <div class="row">
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Federal<span class="asterisco">*</span></span><a class="" data-content="Valor total de impostos federais da NFS-e em relação ao valor total do serviço" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                                <div class="input-group"><span class="input-group-addon sem-borda-direita ">R$</span><input class="form-control monetario sem-borda-esquerda aceita-zero" data-val="true" data-val-number="O campo Federal deve ser um número." id="ValorTributos_ValorTotalFederal" inputmode="numeric" maxlength="22" name="ValorTributos.ValorTotalFederal" type="text" value=""></div>
                                <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.ValorTotalFederal" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Estadual<span class="asterisco">*</span></span><a class="" data-content="Valor total de impostos estaduais da NFS-e em relação ao valor total do serviço" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                                <div class="input-group"><span class="input-group-addon sem-borda-direita ">R$</span><input class="form-control monetario sem-borda-esquerda aceita-zero" data-val="true" data-val-number="O campo Estadual deve ser um número." id="ValorTributos_ValorTotalEstadual" inputmode="numeric" maxlength="22" name="ValorTributos.ValorTotalEstadual" type="text" value=""></div>
                                <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.ValorTotalEstadual" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Municipal<span class="asterisco">*</span></span><a class="" data-content="Valor total do imposto municipal da NFS-e em relação ao valor total do serviço" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                                <div class="input-group"><span class="input-group-addon sem-borda-direita ">R$</span><input class="form-control monetario sem-borda-esquerda aceita-zero" data-val="true" data-val-number="O campo Municipal deve ser um número." id="ValorTributos_ValorTotalMunicipal" inputmode="numeric" maxlength="22" name="ValorTributos.ValorTotalMunicipal" type="text" value=""></div>
                                <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.ValorTotalMunicipal" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="radiobutton "><label><input id="ValorTributos_TipoValorTributos" name="ValorTributos.TipoValorTributos" type="radio" value="2">Configurar os valores percentuais correspondentes<span class="cr"><i class="cr-icon"></i></span></label></div>
                <div id="pnlValoresPercentuais" style="display:none;">
                    <div class="row">
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Federal<span class="asterisco">*</span></span><a class="" data-content="Percentual total de impostos federais da NFS-e em relação ao valor total do serviço" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                                <div class="input-group"><input class="form-control percentual sem-borda-direita aceita-zero" data-val="true" data-val-number="O campo Federal deve ser um número." id="ValorTributos_PercentualTotalFederal" maxlength="6" name="ValorTributos.PercentualTotalFederal" type="text" value=""><span class="input-group-addon sem-borda-esquerda ">%</span></div>
                                <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.PercentualTotalFederal" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Estadual<span class="asterisco">*</span></span><a class="" data-content="Percentual total de impostos estaduais da NFS-e em relação ao valor total do serviço" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                                <div class="input-group"><input class="form-control percentual sem-borda-direita aceita-zero" data-val="true" data-val-number="O campo Estadual deve ser um número." id="ValorTributos_PercentualTotalEstadual" maxlength="6" name="ValorTributos.PercentualTotalEstadual" type="text" value=""><span class="input-group-addon sem-borda-esquerda ">%</span></div>
                                <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.PercentualTotalEstadual" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="form-group form-group-lg">
                                <label class="control-label"><span>Municipal<span class="asterisco">*</span></span><a class="" data-content="Percentual total do imposto municipal da NFS-e em relação ao valor total do serviço" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                                <div class="input-group"><input class="form-control percentual sem-borda-direita aceita-zero" data-val="true" data-val-number="O campo Municipal deve ser um número." id="ValorTributos_PercentualTotalMunicipal" maxlength="6" name="ValorTributos.PercentualTotalMunicipal" type="text" value=""><span class="input-group-addon sem-borda-esquerda ">%</span></div>
                                <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.PercentualTotalMunicipal" data-valmsg-replace="true"></span>
                            </div>
                        </div>
                    </div>
                </div>
                    <div id="pnlOpcaoParaMEI" style="display:none;">
                        <div class="radio-option-block">
                            <div class="radiobutton "><label><input id="ValorTributos_TipoValorTributos" name="ValorTributos.TipoValorTributos" type="radio" value="3">Não informar nenhum valor estimado para os Tributos (Decreto 8.264/2014)<span class="cr"><i class="cr-icon"></i></span></label></div>
                        </div>
                    </div>
                    <div id="pnlOpcaoParaEPP" style="">
                        <div class="radio-option-block">
                            <div class="radiobutton "><label><input checked="checked" id="ValorTributos_TipoValorTributos" name="ValorTributos.TipoValorTributos" type="radio" value="4">Informar alíquota do Simples Nacional<span class="cr"><i class="cr-icon"></i></span></label></div>
                        </div>
                        <div id="pnlValorAliquotaSN" style="">
                            <div class="row">
                                <div class="col-xs-12 col-md-4">
                                    <div class="form-group form-group-lg">
                                        <label class="control-label"><span>Alíquota no Simples Nacional<span class="asterisco">*</span></span><a class="" data-content="Descrição" data-placement="top" data-toggle="popover" data-trigger="focus" role="button" tabindex="0" data-original-title="" title=""><i class="fa fa-question-circle helpBox"></i></a></label>
                                        <div class="input-group"><input class="form-control percentual" data-val="true" data-val-number="O campo Alíquota no Simples Nacional deve ser um número." id="ValorTributos_AliquotaSN" maxlength="6" name="ValorTributos.AliquotaSN" type="text" value="9,00"><span class="input-group-addon sem-borda-esquerda ">%</span></div>
                                        <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.AliquotaSN" data-valmsg-replace="true"></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                <span class="field-validation-valid text-danger" data-valmsg-for="ValorTributos.TipoValorTributos" data-valmsg-replace="true"></span>
            </div>

  ### Avançar
    <button type="submit" class="btn btn-lg btn-primary direita has-spin">
                <span>Avançar</span><img src="/EmissorNacional/img/btn-avancar.svg">
            </button>

  ### Tela 4 - Final - "Emitr NFS-e
  Essa tela final é só revisão do que foi feito e aí você podde voltar ou editar.

  Botão final de confirmação:
  <button id="btnProsseguir" value="DPS" type="button" class="btn btn-lg btn-primary direita">
                  <span>Emitir NFS-e</span><img src="/EmissorNacional/img/btn-avancar.svg">
              </button>

# Prompt
Desenvolva uma automação via Chrome MCP que irá automatizar o trabalho de geração de Notas Fiscias através do novo portal de NFSe. O ramo específico é para advocacia. Quando formos utilizar eu quero que você faça um onboarding inicial com as perguntas abaixo e depois deixe pré-configurado conforme as minhas respostas (ou respostas do usuário), salve as informações localmente para referência futura. Nas próximas utilizações você vai utiliza-las como padrão e só receber os dados do tomador do serviço (CPF*, Nome, Email) e o valor da Nota Fiscal* bem como a alíquota e regras que o usuário escolher ou estiver sujeito conforme a situação dele . Para fluxos diferentes quando envolver intermediários, governo siga o roteiro específico.

# Configuração Inicial - Onboarding
Informações Gerais: IBS/CBS?
  O que você vai perguntar e configurar de acordo: "Você optou pela sistemática do IBS/CBS?"

Categoria do Emitente:
  O que você vai perguntar e configurar de acordo: "Qual categoria geralmente você emite a nota fiscal?"
  Options: Prestador/Fornecedor -> Padrão, Tomador/Adquirente, Intermediário

Regime de Apuração dos Tributos no Simples Nacional*
  O que você vai perguntar e configurar de acordo: "Qual Regime de Apuração dos Tributos do Simples Nacional?"
  Options:
   - Regime de apuração dos tributos federais e municipal pelo Simples Nacional -> Padrão
   - Regime de apuração dos tributos federais pelo Simples Nacional e o ISSQN pela NFS-e conforme respectiva legislação municipal do tributo
   - Regime de apuração dos tributos federais e municipal pela NFS-e conforme respectivas legislações federal e municipal de cada tributo

 Compras Governamentais:
    O que você vai perguntar e configurar de acordo: "Você trabalha com compras governamentais?"
    Options: Sim/Não -> Padrão Não

  Local da Prestação do Serviço:
    - Brasil SEMPRE ?  -> Padrão
    - Exterior?
    - A maioria vai ser só no Brasil, então essa configuração é só para se excepcionalmente o usuário trabalhar no exterior

  Intermediário do Serviço
    - Trabalha com intermediários?

  Qual municipio presta serviços?

  Presta serviços fora do Município?
    -> Tem alguns municipios principais ou prefere informar de acordo com a necessidade?

  Usa somente o código de tributaçõa 17.14.01 (advocacia) ou algum outro código?
      -> Importante porque esse vai ser sempre o padrao, se for algo fora disso o usuário já deixa configurado

  Trabalha com alguma hipótese de imunidade de ISSQN?

  Item NBS, quais desses costuma usar (abra um prompt com multi select)
    113011000 - Serviços de representação e consultoria jurídica criminal
    113012000 - Serviços de representação e consultoria jurídica em outras áreas do direito, exceto consultoria tributária
    113019000 - Serviços jurídicos não classificados em subposições anteriores
    113031000 - Serviços de consultoria tributária para pessoas jurídicas

    Se escolher apenas um, siga com esse sempre

  Qual descrição padrão quer colocar nos serviços prestados?
    "Serviços Advocatícios"
    ou "Criar sua descrição" -> Pode digitar
    ou "sempre pedir uma descrição personalizada"

  Informações Complementares
    Ver se o usuário usa o campo


# Configurações de Lançamento
O que o usuário precisa te informar e você precisa perguntar caso não receba:
  - Data de Competência *
  - CPF/CNPJ do Tomador *
  - Telefone / Email / Endereço (Opcional todos)
  - Destinatário do Serviço: Para fins de apuração do IBS/CBS, o destinatário é o próprio adquirente? -> Isso é só se vir com o mesmo CPF/CNPJ e se tiver habilitado o modo IBS/CBS
  - Se ele trabalhar com compra governamental, pergunte sempre.
  - Se optar por intermediários, a localização do intermediário
  - Local do fornecimento: Se não falar nada segue o padrao das configurações se tiver apenas um, se for em multiplas cidades, perguntar
  - Código de Tributação use sempre 17.14.01 a menso que o usuário escreva algo diferente ou tiver configurado diferente
  - Imunidade: Siga o que o usuário disser especialmente se ele tiver configurado alguma situação de imunidade
  - Item NBS: Veja qual é o padrão e siga com esse a menos que o usuário fale outra coisa. Se for multiplos códigos, pergunte.
  - Qual descrição padrão quer colocar nos serviços prestados? Se o usuário seguir sempre um padrão, pode colocar essa, do contrário veja qual é a sua configuração e se for o caso pergunte.
  - Valor*
  - Descontos (Opcional)
  - Alíquota do simples nacional *

----


