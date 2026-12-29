function cadastrar(item_id){
    window.location.href = `/medidas/itens-pedidos/${item_id}/cadastro/SobMedida/feminina`
}

function atualizar(medida_id){
window.location.href = `/medidas/itens-pedidos/${medida_id}/atualizar/SobMedida/feminina`
}

function voltar(item_id){
    window.location.href = `/itens-pedidos/detalhes/${item_id}`
}

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modalExcluirMedidaSobMedida')
    const confirmar = modal?.querySelector('.confirm-delete-button')

    modal?.addEventListener('show.bs.modal', (event) => {
        const vinculoId = event.relatedTarget?.dataset.vinculoId

        if (!vinculoId) {
            confirmar.disabled = true
            console.error('Não foi possível obter o vínculo da medida.')
            return
        }

        confirmar.disabled = false
        confirmar.onclick = () => deletarMedidaSobMedidaFeminina(vinculoId)
    })
})

async function deletarMedidaSobMedidaFeminina(vinculo_id){
    const response = await fetch(`/medidas/itens-pedidos/${vinculo_id}`,{
        method:"DELETE",
        headers:{
            'Content-Type':'application/json',
            'X-Requested-With': 'XMLHttpRequest'
        }
    })
    if(response.redirected){
        window.location.assign(response.url)
    }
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