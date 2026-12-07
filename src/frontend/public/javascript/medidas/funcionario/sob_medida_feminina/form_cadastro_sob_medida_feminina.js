document.addEventListener('DOMContentLoaded',()=>{
    mascaras()
    const form = document.getElementById('form')
    form.addEventListener('submit', (e)=>{
        e.preventDefault()
        const url = window.location.pathname
        const partes = url.split('/')
        const funcionarioId = +sessionStorage.getItem('funcionarioId')
        const dados = {
            tipo_medida:"sob_medida",
            medidas:[
                {
                    funcionario_id:funcionarioId,
                    sexo:"feminino",
                    busto : document.getElementById('inputBusto').value,
                    cintura : document.getElementById('inputCintura').value,
                    quadril : document.getElementById('inputQuadril').value,
                    comprimento : document.getElementById('inputComprimento').value,
                    ombro : document.getElementById('inputOmbro').value,
                    costas : document.getElementById('inputCostas').value,
                    comprimento_da_manga : document.getElementById('inputCManga').value,
                    largura_da_manga : document.getElementById('inputLManga').value
                }
            ]
            
        }
        
        adicionarMedida(dados,funcionarioId)
    })
})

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

async function adicionarMedida(medidas,funcionarioId){
    try {
        const response = await fetch(`/medidas/funcionarios`,{
            method: 'POST',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(medidas)
        })
        const data = await response.json()
        if(!response.ok){
            throw new Error(data.erro)
        }
        console.log(data,'\n',data.msg,'\n',response.ok)
        window.location.href = `/medidas/funcionarios/listar/${funcionarioId}?msg=${data.msg}`
    } catch (error) {
        console.log(error)
        window.location.href = `/medidas/funcionarios?error=${error}`
    }
}

function voltar(){
    funcionario_id = sessionStorage.getItem('funcionarioId')
    window.location.href = `/medidas/funcionarios/listar/${funcionario_id}`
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