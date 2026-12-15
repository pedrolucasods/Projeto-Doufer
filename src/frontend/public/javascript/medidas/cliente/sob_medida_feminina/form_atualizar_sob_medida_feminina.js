const form = document.getElementById('form')
document.addEventListener('DOMContentLoaded',()=>{
    mascaras()
})
form.addEventListener('submit', async function (e) {
    e.preventDefault()
    // pegando o id do cliente
    const clienteId = Number(form.dataset.clienteId)
    const medidaId = Number(form.dataset.medidaId)
    console.log(medidaId)
    // montando o body
    let busto = document.getElementById('inputBusto').value
    let cintura = document.getElementById('inputCintura').value
    let quadril = document.getElementById('inputQuadril').value
    let comprimento = document.getElementById('inputComprimento').value
    let ombro = document.getElementById('inputOmbro').value
    let costas = document.getElementById('inputCostas').value
    let comprimento_da_manga = document.getElementById('inputCManga').value
    let largura_da_manga = document.getElementById('inputLManga').value

    let Medidas = {
        sexo: "feminino",
        busto: (busto != null) ? busto : null,
        cintura: (cintura != null) ? cintura : null,
        quadril: (quadril != null) ? quadril : null,
        comprimento: (comprimento != null) ? comprimento : null,
        ombro: (ombro != null) ? ombro : null,
        costas: (costas != null) ? costas : null,
        comprimento_da_manga: (comprimento_da_manga != null) ? comprimento_da_manga : null,
        largura_da_manga: (largura_da_manga != null) ? largura_da_manga : null
    }

    console.log(Medidas)
    let contatador_medidas_vazias = 0
    Object.values(Medidas).forEach( valor =>{
        if(valor == ""){
            contatador_medidas_vazias += 1
        }
    })
    if(contatador_medidas_vazias == 7){
        deletarMedidaSobMedida(medidaId,clienteId)
    }else if(contatador_medidas_vazias < 7){
        Medidas.medida_id = medidaId
        Medidas.cliente_id = clienteId
        const dados = {
            tipo_medida:"sob_medida",
            medidas:[Medidas]
        }
        atualizarMedida(dados,clienteId)
    }

})

async function deletarMedidaSobMedida(medidaId, clienteId) {
    try {
        const dados = {
            tipo_medida:"sob_medida",
            medida_id:medidaId,
            cliente_id:clienteId,
            medidas:[{sexo:"feminino"}]
        }
        const response = await fetch(`/medidas/clientes`,{
            method:"DELETE",
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(dados)
        })
        const data = await response.json()
        if(!response.ok){
            throw new Error(data.erro)
        }
        window.location.href = `/medidas/clientes/listar/${clienteId}?msg=${data.msg}`
     } catch (error) {
        const erro = error
        window.location.href= `/medidas/clientes/listar/${clienteId}?error=${erro}`
     }
}

async function atualizarMedida(dados,clienteId){
    try {
        const response = await fetch('/medidas/clientes',{
            method:'PUT',
            headers:{
                'Content-Type':'application/json'
            },
            body: JSON.stringify(dados)
        })
        const data = await response.json()
        if(!response.ok){
            throw new Error(data.erro)
        }
        window.location.href = `/medidas/clientes/listar/${clienteId}?msg=${data.msg}`
    } catch (error) {
        window.location.href = `/medidas/clientes/${clienteId}/${dados.medidas[0].medida_id}/sob/feminina?error=${error}`
    }
}

function mascaras(){
    MascarasMedidas.aplicar([
        'inputBusto',
        'inputCintura',
        'inputQuadril',
        'inputComprimento',
        'inputOmbro',
        'inputCostas',
        'inputCManga',
        'inputLManga'
    ])
}

function voltar(){
    const clienteId = form.dataset.clienteId
    window.location.href = `/medidas/clientes/listar/${clienteId}`   
}


