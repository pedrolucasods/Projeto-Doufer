document.addEventListener('DOMContentLoaded',()=>{
    mascaras()
    const form = document.getElementById('form')
    form.addEventListener('submit', (e)=>{
        e.preventDefault()
        const funcionarioId = Number(form.dataset.funcionarioId)
        const dados = {
            tipo_medida:"sob_medida",
            medidas:[
                {
                    funcionario_id:funcionarioId,
                    sexo:"masculino",
                    ombro : document.getElementById('inputOmbro').value,
                    circunferencia_torax : document.getElementById('inputCircunferenciaTorax').value,
                    circunferencia_abdomen : document.getElementById('inputCircunferenciaAbdomen').value,
                    costa : document.getElementById('inputCosta').value,
                    comprimento_da_manga : document.getElementById('inputComprimentoManga').value,
                    largura_punho : document.getElementById('inputLarguraPunho').value,
                    largura_da_manga : document.getElementById('inputLarguraManga').value,
                    comprimento_corpo : document.getElementById('inputComprimentoCorpo').value
                }
            ]
            
        }
        
        adicionarMedida(dados,funcionarioId)
    })
})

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

async function adicionarMedida(medidas,funcionarioId){
    const response = await fetch(`/medidas/funcionarios`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'X-Requested-With': 'XMLHttpRequest'
        },
        body: JSON.stringify(medidas)
    })
    if(response.redirected){
        window.location.assign(response.url)
    }
}

function voltar(){
    const funcionario_id = document.getElementById('form').dataset.funcionarioId
    window.location.href = `/medidas/funcionarios/listar/${funcionario_id}`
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