const form = document.getElementById('form')
document.addEventListener('DOMContentLoaded',()=>{
    mascaras()
})
form.addEventListener('submit', async function (e) {
    e.preventDefault()
    const funcionarioId = Number(form.dataset.funcionarioId)
    const medidaId = Number(form.dataset.medidaId)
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
    Medidas.medida_id = medidaId
    Medidas.funcionario_id = funcionarioId
    const dados = {
        tipo_medida:"sob_medida",
        medidas:[Medidas]
    }
    atualizarMedida(dados)

})

async function atualizarMedida(dados){
    const response = await fetch('/medidas/funcionarios',{
        method:'PUT',
        headers:{
            'Content-Type':'application/json',
            'X-Requested-With': 'XMLHttpRequest'
        },
        body: JSON.stringify(dados)
    })
    if(response.redirected){
        window.location.assign(response.url)
    }
}

function mascaras(){
    MascarasMedidas.aplicar([
        'inputOmbro',
        'inputCircunferenciaTorax',
        'inputCircunferenciaAbdomen',
        'inputCosta',
        'inputComprimentoManga',
        'inputLarguraPunho',
        'inputLarguraManga',
        'inputComprimentoCorpo'
    ])
}

function voltar(){
    const funcionarioId = form.dataset.funcionarioId
    window.location.href = `/medidas/funcionarios/listar/${funcionarioId}`   
}

setTimeout(() =>{
    const msg = document.getElementById('msg')
    msg?.classList.add("fade")
    msg?.classList.remove("show")
    window.history.replaceState({}, document.title, window.location.pathname)
}, 5000)

setTimeout(() =>{
    const diverro = document.getElementById('errordiv')
    diverro?.classList.add("fade")
    diverro?.classList.remove("show")
    window.history.replaceState({}, document.title, window.location.pathname)
}, 5000)