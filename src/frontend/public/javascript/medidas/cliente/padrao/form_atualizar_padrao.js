document.addEventListener('DOMContentLoaded',()=>{
    const form = document.getElementById('formUpMedidaPadrao')
    const clienteId = Number(form.dataset.clienteId)
    const medidaId = Number(form.dataset.medidaId)
    form.addEventListener('submit',(e)=>{
        e.preventDefault()
        let dados = {
            tipo_medida:"padrao",
            medidas:[{
                medida_id:medidaId,
                cliente_id:clienteId,
                sexo:document.getElementById('sexo').value,
                tamanho:document.getElementById('tamanho').value,
                ajuste:document.getElementById('ajuste').value
            }]
        }
        let infoMedidas = dados.medidas[0]
        if(infoMedidas.tamanho == '' && infoMedidas.ajuste == ''){
            deletarMedida(medidaId,clienteId)
        }else{
            atualizarMedida(dados,clienteId,medidaId)
        }
        
    })
})

async function atualizarMedida(dados,clienteId,medida_id){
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
        window.location.href = `/medidas/clientes/${clienteId}/${medida_id}/padrao?error=${error}`
    }
}

async function deletarMedida(medidaId, clienteId) {
    try {
        const dados = {
            tipo_medida:"padrao",
            medida_id:medidaId,
            cliente_id:clienteId,
            medidas:[{sexo:document.getElementById('sexo').value}]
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

function voltar(){
    const clienteId = document.getElementById('formUpMedidaPadrao').dataset.clienteId
    window.location.href = `/medidas/clientes/listar/${clienteId}`   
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