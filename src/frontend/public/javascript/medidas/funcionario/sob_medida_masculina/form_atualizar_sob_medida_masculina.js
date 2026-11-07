const form = document.getElementById('form')
document.addEventListener('DOMContentLoaded',()=>{
    mascaras()
})
form.addEventListener('submit', async function (e) {
    e.preventDefault()
    const funcionarioId = sessionStorage.getItem('funcionarioId')
    let medidaId = sessionStorage.getItem('medida_id_sob_masculina')
    console.log(medidaId)
    // montando o body
    // let busto = document.getElementById('inputBusto').value
    // let cintura = document.getElementById('inputCintura').value
    // let quadril = document.getElementById('inputQuadril').value
    // let comprimento = document.getElementById('inputComprimento').value
    // let ombro = document.getElementById('inputOmbro').value
    // let costas = document.getElementById('inputCostas').value
    // let comprimento_da_manga = document.getElementById('inputCManga').value
    // let largura_da_manga = document.getElementById('inputLManga').value

    let Medidas = {
        sexo: "masculino",
        ombro : document.getElementById('inputOmbro').value,
        circunferencia_torax : document.getElementById('inputCircunferenciaTorax').value,
        circunferencia_abdomen : document.getElementById('inputCircunferenciaAbdomen').value,
        costa : document.getElementById('inputCosta').value,
        comprimento_manga : document.getElementById('inputComprimentoManga').value,
        largura_punho : document.getElementById('inputLarguraPunho').value,
        largura_manga : document.getElementById('inputLarguraManga').value,
        comprimento_corpo : document.getElementById('inputComprimentoCorpo').value
    }

    console.log(Medidas)
    const valoresMedidas = [
        Medidas.ombro,
        Medidas.circunferencia_torax,
        Medidas.circunferencia_abdomen,
        Medidas.costa,
        Medidas.comprimento_manga,
        Medidas.largura_punho,
        Medidas.largura_manga,
        Medidas.comprimento_corpo
    ]
    const medidasVazias = valoresMedidas.every(valor => valor.trim() === "")

    if (medidasVazias) {
        const idMedida = medidaId || document.getElementById('medidaId').value
        const mensagem = encodeURIComponent('Campos estão vazios!')
        window.location.href = `/medidas/funcionarios/${idMedida}/sob/masculina?error=${mensagem}`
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
        window.location.href = `/medidas/funcionarios/${dados.medidas[0].medida_id}/sob/masculina?error=${error}`
    }
}

function mascaras(){
    const inputIds = [
        'inputOmbro',
        'inputCircunferenciaTorax',
        'inputCircunferenciaAbdomen',
        'inputCosta',
        'inputComprimentoManga',
        'inputLarguraPunho',
        'inputLarguraManga',
        'inputComprimentoCorpo'
    ]

    inputIds.forEach(id => mask(document.getElementById(id)))
}


function mask(input){
    const inputMask = IMask(input,{
        mask: '000cm',
        lazy: true
    })

    input.addEventListener('blur', () => {
        const digits = inputMask.unmaskedValue
        if (digits) {
            inputMask.value = digits.padStart(3, '0')
        }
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