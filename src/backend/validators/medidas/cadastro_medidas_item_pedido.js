function ValidadorCadastroMedidaItemPedido(Dados,res){
    const campos = Object.keys(Dados)
    if(campos.length==4){
        if( !campos.includes('item_pedido_id') || !campos.includes('tipo_medida') || !campos.includes('quantidade') || !campos.includes('medidas') ){
            res.status(400).json({'erro':'Erro ao cadastrar medida do Item Pedido!'})
            return false
        }
    }else if(campos .length == 5){
        if( !campos.includes('item_pedido_id') || !campos.includes('funcionario_id') || !campos.includes('tipo_medida') || !campos.includes('quantidade') || !campos.includes('medidas') ){
            res.status(400).json({'erro':'Erro ao cadastrar medida do Item Pedido!'})
            return false
        }
    }
    else{
        res.status(400).json({'erro':'Erro ao cadastrar medida do Item Pedido!'})
        return false
    }
    

    const campos_medidas = Object.keys(Dados.medidas[0])
    const sexos = ['masculino','feminino']
    if(campos.length == 5){
        if (!campos_medidas.includes('sexo') || !sexos.includes(Dados.medidas[0].sexo)) {
                res.status(400).json({'erro':'Erro ao cadastrar medida!'})
                return false
            }
            if (campos_medidas.length != 1) {
                res.status(400).json({'erro':'Erro ao cadastrar medida!'})
                return false
            }
        return true
    }


    if(Dados.tipo_medida == 'padrao'){
        const valores_tamanho_padrao = ['','P','PP','M','G','GG','EXG','SEGUIR MEDIDA']
        if (
            !campos_medidas.includes('sexo') ||
            !campos_medidas.includes('tamanho') ||
            !campos_medidas.includes('ajuste')
            ) {
                res.status(400).json({'erro':'Erro ao cadastrar medida!'})
                return false
            }
            if (campos_medidas.length != 3) {
                res.status(400).json({'erro':'Erro ao cadastrar medida!'})
                return false
            }
        
        if(!valores_tamanho_padrao.includes(Dados.medidas[0].tamanho) || !sexos.includes(Dados.medidas[0].sexo)){
            res.status(400).json({'erro':'Erro ao cadastrar medida!'})
            return false
        }
    }else if(Dados.tipo_medida == 'sob_medida'){
        const sexos = ['masculino','feminino']
        if (campos_medidas.length != 9) {
            res.status(400).json({'erro':'Erro ao cadastrar medida!'})
            return false
        }
        if(!sexos.includes(Dados.medidas[0].sexo)){
            res.status(400).json({'erro':'Erro ao cadastrar medida!'})
            return false
        }
        if(Dados.medidas[0].sexo == "feminino"){
            if (
                !campos_medidas.includes('sexo') ||
                !campos_medidas.includes('busto') ||
                !campos_medidas.includes('cintura') ||
                !campos_medidas.includes('quadril') ||
                !campos_medidas.includes('comprimento') ||
                !campos_medidas.includes('ombro') ||
                !campos_medidas.includes('costas') ||
                !campos_medidas.includes('comprimento_da_manga') ||
                !campos_medidas.includes('largura_da_manga')
            ) {
                res.status(400).json({'erro':'Erro ao cadastrar medida!'})
                return false
            }
        }else{
            if (
                !campos_medidas.includes('sexo') ||
                !campos_medidas.includes('ombro') ||
                !campos_medidas.includes('circunferencia_torax') ||
                !campos_medidas.includes('circunferencia_abdomen') ||
                !campos_medidas.includes('costa') ||
                !campos_medidas.includes('comprimento_manga') ||
                !campos_medidas.includes('largura_punho') ||
                !campos_medidas.includes('largura_manga') ||
                !campos_medidas.includes('comprimento_corpo')
            ) {
                res.status(400).json({'erro':'Erro ao cadastrar medida!'})
                return false
            }
        }
    }else{
        res.status(400).json({'erro':'Tipo de medida inválida!'})
        return false
    }
    return true
}

module.exports = {ValidadorCadastroMedidaItemPedido}