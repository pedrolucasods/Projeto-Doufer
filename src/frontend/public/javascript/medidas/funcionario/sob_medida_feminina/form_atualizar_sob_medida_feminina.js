const form = document.getElementById('form')
document.addEventListener('DOMContentLoaded',()=>{
    mascaras()
})
form.addEventListener('submit', async function (e) {
    e.preventDefault()
    const funcionarioId = sessionStorage.getItem('funcionarioId')
    let medidaId = sessionStorage.getItem('medida_id_sob_feminina')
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
    const valoresMedidas = [
        busto,
        cintura,
        quadril,
        comprimento,
        ombro,
        costas,
        comprimento_da_manga,
        largura_da_manga
    ]
    const medidasVazias = valoresMedidas.every(valor => valor.trim() === "")

    if (medidasVazias) {
        const idMedida = medidaId || document.getElementById('medidaId').value
        const mensagem = encodeURIComponent('Campos estão vazios!')
        window.location.href = `/medidas/funcionarios/${idMedida}/sob/feminina?error=${mensagem}`
    } else {
        Medidas.medida_id = medidaId
        Medidas.funcionario_id = funcionarioId
        const dados = {
            tipo_medida:"sob_medida",
            medidas:[Medidas]
        }
        atualizarMedida(dados,funcionarioId)
    }

})

async function atualizarMedida(dados,funcionarioId){
    try {
        const response = await fetch('/medidas/funcionarios',{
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
        window.location.href = `/medidas/funcionarios/listar/${funcionarioId}?msg=${data.msg}`
    } catch (error) {
        window.location.href = `/medidas/funcionarios/${dados.medidas[0].medida_id}/sob/feminina?error=${error}`
    }
}

function mascaras(){
    let inputBusto = document.getElementById('inputBusto')
    mask(inputBusto)
    
    

    const inputCintura = document.getElementById('inputCintura')
    mask(inputCintura)

    const inputQuadril = document.getElementById('inputQuadril')
    mask(inputQuadril)

    const inputComprimento = document.getElementById('inputComprimento')
    mask(inputComprimento)

    const inputOmbro = document.getElementById('inputOmbro')
    mask(inputOmbro)

    const inputCostas = document.getElementById('inputCostas')
    mask(inputCostas)

    const inputCManga = document.getElementById('inputCManga')
    mask(inputCManga)

    const inputLManga = document.getElementById('inputLManga')
    mask(inputLManga)
}


function mask(input){
    IMask(input,{
        mask:'000cm'
    })

}

function voltar(){
    const funcionarioId = sessionStorage.getItem('funcionarioId')
    window.location.href = `/medidas/funcionarios/listar/${funcionarioId}`   
}

setTimeout(() =>{
    const msg = document.getElementById('msg')
    msg.classList.add("fade")
    msg.classList.remove("show")
    window.history.replaceState({}, document.title, window.location.pathname)
}, 5000)

setTimeout(() =>{
    const diverro = document.getElementById('errordiv')
    diverro.classList.add("fade")
    diverro.classList.remove("show")
    window.history.replaceState({}, document.title, window.location.pathname)
}, 5000)