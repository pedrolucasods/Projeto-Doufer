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
            atualizarMedida(dados)
        }
        
    })
})

async function atualizarMedida(dados){
    const response = await fetch('/medidas/clientes',{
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

async function deletarMedida(medidaId, clienteId) {
    const dados = {
        tipo_medida:"padrao",
        medida_id:medidaId,
        cliente_id:clienteId,
        medidas:[{sexo:document.getElementById('sexo').value}]
    }
    const response = await fetch(`/medidas/clientes`,{
        method:"DELETE",
        headers:{
            'Content-Type':'application/json',
            'X-Requested-With': 'XMLHttpRequest'
        },
        body:JSON.stringify(dados)
    })
    if(response.redirected){
        window.location.assign(response.url)
    }
}

function voltar(){
    const clienteId = document.getElementById('formUpMedidaPadrao').dataset.clienteId
    window.location.href = `/medidas/clientes/listar/${clienteId}`   
}

setTimeout(() =>{
    const msg = document.getElementById('msg')
    if(msg){
        msg.classList.add("fade")
        msg.classList.remove("show")
        window.history.replaceState({}, document.title, window.location.pathname)
    }
}, 5000)

setTimeout(() =>{
    const diverro = document.getElementById('errordiv')
    if(diverro){
        diverro.classList.add("fade")
        diverro.classList.remove("show")
        window.history.replaceState({}, document.title, window.location.pathname)
    }
}, 5000)