document.addEventListener('DOMContentLoaded',()=>{
    const form = document.getElementById('formAddMedidaSobMedidaItemPedido')
    mascaras()
    form.addEventListener('submit',(e)=>{
        e.preventDefault()
        const url = window.location.pathname
        const parametros = url.split('/')
        const item_id = +parametros[3]
        e.preventDefault()
        let dados = {
            item_pedido_id:item_id,
            quantidade:+document.getElementById('quantidade').value,
            tipo_medida:"sob_medida",
            medidas:[{
                sexo:'masculino',
                ombro:document.getElementById('ombro').value,
                circunferencia_torax:document.getElementById('circunferencia_torax').value,
                circunferencia_abdomen:document.getElementById('circunferencia_abdomen').value,
                costa:document.getElementById('costa').value,
                comprimento_manga:document.getElementById('comprimento_manga').value,
                largura_punho:document.getElementById('largura_punho').value,
                largura_manga:document.getElementById('largura_manga').value,
                comprimento_corpo:document.getElementById('comprimento_corpo').value
            }]
        }
        adicionarMedidas(dados)
    })
})

function mascaras(){
    MascarasMedidas.aplicar([
        'ombro',
        'circunferencia_torax',
        'circunferencia_abdomen',
        'costa',
        'comprimento_manga',
        'largura_punho',
        'largura_manga',
        'comprimento_corpo'
    ])
}

async function adicionarMedidas(dados){
    try {
        if(dados.quantidade<0){
            throw new Error('Quantidade Inválido ou Superior a Disponivel!')
        }
        let qtd_sem = 0
        for(let valor of Object.values(dados.medidas[0])){
            if(valor == ''){
                qtd_sem +=1
            }
        }
        if(qtd_sem == 8){
            throw new Error('Nenhuma Medida Informada!')
        }
        
        const response = await fetch(`/medidas/itens-pedidos`,{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(dados)
        })

        const data = await response.json()
        if(!response.ok){
            throw new Error(data.erro)
        }

        window.location.href = `/medidas/itens-pedidos/${dados.item_pedido_id}/SobMedida/masculina?msg=${data.msg}`
    } catch (error) {
        window.location.href = `/medidas/itens-pedidos/${dados.item_pedido_id}/cadastro/SobMedida/masculina?error=${error}`
    }
}

function voltar(id){
    window.location.href = `/medidas/itens-pedidos/${id}/SobMedida/masculina`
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