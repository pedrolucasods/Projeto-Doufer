document.addEventListener('DOMContentLoaded',()=>{
    const form = document.getElementById('formAddMedidaSobMedidaItemPedido')
    mascaras()
    form.addEventListener('submit',(e)=>{
        e.preventDefault()
        const url = window.location.pathname
        const parametros = url.split('/')
        const medida_id = parametros[3]
        e.preventDefault()
        let dados = {
            item_pedido_medida_id:+document.getElementById('vinculo_id').value,
            medida_id:+medida_id,
            tipo_medida:"sob_medida",
            quantidade:+document.getElementById('quantidade').value,
            medidas:[{
                sexo:document.getElementById('sexo').value,
                busto:document.getElementById('busto').value,
                cintura:document.getElementById('cintura').value,
                quadril:document.getElementById('quadril').value,
                comprimento:document.getElementById('comprimento').value,
                ombro:document.getElementById('ombro').value,
                costas:document.getElementById('costas').value,
                comprimento_da_manga:document.getElementById('comprimento_da_manga').value,
                largura_da_manga:document.getElementById('largura_da_manga').value
            }]
        }
        atualizar_medidas(dados)
    })
})

function mascaras(){
    MascarasMedidas.aplicar([
        'ombro',
        'costas',
        'busto',
        'cintura',
        'quadril',
        'comprimento',
        'comprimento_da_manga',
        'largura_da_manga'
    ])
}

async function atualizar_medidas(dados){
    const response = await fetch(`/medidas/itens-pedidos`,{
        method:'PUT',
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
    window.location.href = `/pedidos/detalhes/${id}`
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