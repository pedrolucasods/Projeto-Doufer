document.addEventListener('DOMContentLoaded',()=>{
    const form = document.getElementById('formUpMedidaPadrao')
    const funcionarioId = Number(form.dataset.funcionarioId)
    const medidaId = Number(form.dataset.medidaId)
    form.addEventListener('submit',(e)=>{
        e.preventDefault()
        let dados = {
            tipo_medida:"padrao",
            medidas:[{
                medida_id:medidaId,
                funcionario_id:funcionarioId,
                sexo:document.getElementById('sexo').value,
                tamanho:document.getElementById('tamanho').value,
                ajuste:document.getElementById('ajuste').value
            }]
        }
        let infoMedidas = dados.medidas[0]
        if(infoMedidas.tamanho == '' && infoMedidas.ajuste == ''){
            deletarMedida(medidaId,funcionarioId)
        }else{
            atualizarMedida(dados,funcionarioId,medidaId)
        }
        
    })
})

async function atualizarMedida(dados,funcionarioId,medida_id){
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
        window.location.href = `/medidas/funcionarios/${funcionarioId}/${medida_id}/padrao?error=${error}`
    }
}

async function deletarMedida(medidaId, funcionarioId) {
    try {
        const dados = {
            tipo_medida:"padrao",
            medida_id:medidaId,
            funcionario_id:funcionarioId,
            medidas:[{sexo:document.getElementById('sexo').value}]
        }
        const response = await fetch(`/medidas/funcionarios`,{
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
        window.location.href = `/medidas/funcionarios/listar/${funcionarioId}?msg=${data.msg}`
     } catch (error) {
        const erro = error
        window.location.href= `/medidas/funcionarios/listar/${funcionarioId}?error=${erro}`
     }
}

function voltar(){
    const funcionarioId = document.getElementById('formUpMedidaPadrao').dataset.funcionarioId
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