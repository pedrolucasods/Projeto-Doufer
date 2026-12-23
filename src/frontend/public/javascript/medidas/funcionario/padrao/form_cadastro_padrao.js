document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formAddMedidaPadrao')

    if (!form) return

    const funcionarioId = Number(form.dataset.funcionarioId)

    form.addEventListener('submit', (e) => {
        e.preventDefault()

        if (!funcionarioId) {
            window.location.href = '/funcionarios'
            return
        }

        const dados = {
            tipo_medida: 'padrao',
            medidas: [{
                funcionario_id: funcionarioId,
                sexo: document.getElementById('sexo').value,
                tamanho: document.getElementById('tamanho').value,
                ajuste: document.getElementById('ajuste').value
            }]
        }

        adicionarMedida(dados, funcionarioId)
    })
})

async function adicionarMedida(dados, funcionarioId) {
    const response = await fetch('/medidas/funcionarios', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest'
        },
        body: JSON.stringify(dados)
    })
    if(response.redirected){
        window.location.assign(response.url)
    }
}

function voltar() {
    const funcionarioId = document.getElementById('formAddMedidaPadrao').dataset.funcionarioId
    window.location.href = `/medidas/funcionarios/listar/${funcionarioId}`
}

setTimeout(() => {
    const msg = document.getElementById('msg')
    if (msg) {
        msg.classList.add('fade')
        msg.classList.remove('show')
        window.history.replaceState({}, document.title, window.location.pathname)
    }
}, 5000)

setTimeout(() => {
    const diverro = document.getElementById('errordiv')
    if (diverro) {
        diverro.classList.add('fade')
        diverro.classList.remove('show')
        window.history.replaceState({}, document.title, window.location.pathname)
    }
}, 5000)
