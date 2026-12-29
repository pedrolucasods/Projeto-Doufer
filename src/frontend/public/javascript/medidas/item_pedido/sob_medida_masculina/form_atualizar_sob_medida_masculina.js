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
                sexo: 'masculino',
                ombro: document.getElementById('ombro').value,
                circunferencia_torax: document.getElementById('circunferencia_torax').value,
                circunferencia_abdomen: document.getElementById('circunferencia_abdomen').value,
                costa: document.getElementById('costa').value,
                comprimento_manga: document.getElementById('comprimento_manga').value,
                largura_punho: document.getElementById('largura_punho').value,
                largura_manga: document.getElementById('largura_manga').value,
                comprimento_corpo: document.getElementById('comprimento_corpo').value
            }]
        }
        atualizarMedidas(dados)
    })
})

function mascaras() {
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
    window.location.href = `/medidas/itens-pedidos/${itemId}/SobMedida/masculina`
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
