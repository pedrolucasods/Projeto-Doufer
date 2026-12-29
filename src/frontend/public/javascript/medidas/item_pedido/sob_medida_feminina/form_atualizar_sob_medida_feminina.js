document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formAtualizarMedidaSobMedidaItemPedido')
    mascaras()

    form.addEventListener('submit', (event) => {
        event.preventDefault()
        const dados = {
            item_pedido_medida_id: Number(document.getElementById('item_pedido_medida_id').value),
            medida_id: Number(document.getElementById('medida_id').value),
            tipo_medida: 'sob_medida',
            quantidade: Number(document.getElementById('quantidade').value),
            medidas: [{
                sexo: 'feminino',
                busto: document.getElementById('busto').value,
                cintura: document.getElementById('cintura').value,
                quadril: document.getElementById('quadril').value,
                comprimento: document.getElementById('comprimento').value,
                ombro: document.getElementById('ombro').value,
                costas: document.getElementById('costas').value,
                comprimento_da_manga: document.getElementById('comprimento_da_manga').value,
                largura_da_manga: document.getElementById('largura_da_manga').value
            }]
        }
        atualizarMedidas(dados)
    })
})

function mascaras() {
    MascarasMedidas.aplicar([
        'busto',
        'cintura',
        'quadril',
        'comprimento',
        'ombro',
        'costas',
        'comprimento_da_manga',
        'largura_da_manga'
    ])
}

async function atualizarMedidas(dados) {
    const response = await fetch('/medidas/itens-pedidos', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest'
        },
        body: JSON.stringify(dados)
    })
    if (response.redirected) {
        window.location.assign(response.url)
    }
}

function voltar(itemId) {
    window.location.href = `/medidas/itens-pedidos/${itemId}/SobMedida/feminina`
}

setTimeout(() => {
    const msg = document.getElementById('msg')
    msg?.classList.add('fade')
    msg?.classList.remove('show')
    window.history.replaceState({}, document.title, window.location.pathname)
}, 5000)

setTimeout(() => {
    const errorDiv = document.getElementById('errordiv')
    errorDiv?.classList.add('fade')
    errorDiv?.classList.remove('show')
    window.history.replaceState({}, document.title, window.location.pathname)
}, 5000)
