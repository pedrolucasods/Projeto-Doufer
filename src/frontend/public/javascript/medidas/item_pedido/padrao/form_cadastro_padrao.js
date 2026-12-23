document.addEventListener('DOMContentLoaded',()=>{
    const form = document.getElementById('formAddMedidaPadraoItemPedido')
    form.addEventListener('submit',(e)=>{
        e.preventDefault()
        const url = window.location.pathname
        const parametros = url.split('/')
        const item_id = +parametros[3]
        e.preventDefault()
        let dados = {
            item_pedido_id:item_id,
            quantidade:+document.getElementById('quantidade').value,
            tipo_medida:"padrao",
            medidas:[{
                sexo:document.getElementById('sexo').value,
                tamanho:document.getElementById('tamanho').value,
                ajuste:document.getElementById('ajuste').value
            }]
        }
        adicionarMedidas(dados)
    })
})

async function adicionarMedidas(dados){
    const response = await fetch(`/medidas/itens-pedidos`,{
        method:'POST',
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

function voltar(id){
    window.location.href = `/medidas/itens-pedidos/${id}/padrao`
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