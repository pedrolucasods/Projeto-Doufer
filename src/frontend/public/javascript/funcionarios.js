const btnback = document.getElementById("back")
const clienteId = btnback?.dataset.clienteId
btnback?.addEventListener("click",()=>{
    window.location.href = `/clientes/detalhes/${clienteId}`
})

const btnmedidas = document.getElementById("btn-medidas")
const funcionarioId = btnmedidas?.dataset.funcionarioId
btnmedidas?.addEventListener("click",()=>{
    window.location.href = `/medidas/funcionarios/listar/${funcionarioId}`
})


function aplicarFiltroFuncionarios() {
    const input = document.getElementById('search-funcionario')
    const cards = Array.from(document.querySelectorAll('.card-funcionario'))
    const grid = document.getElementById('grid-funcionarios')
    const emptyState = document.getElementById('empty-state-search')

    if (!input || !grid || !emptyState) return

    const termo = input.value.trim().toLowerCase()
    let encontrados = 0

    cards.forEach((card) => {
        const nome = (card.dataset.nome || '').toLowerCase()
        const id = (card.dataset.id || '').toLowerCase()
        const corresponde = !termo || nome.includes(termo) || id.includes(termo)

        card.style.display = corresponde ? '' : 'none'
        if (corresponde) encontrados++
    })

    grid.style.display = encontrados > 0 ? 'grid' : 'none'
    emptyState.style.display = encontrados > 0 ? 'none' : 'flex'
}

const btnAddFuncionario = document.getElementById("btnAddFuncionario")
btnAddFuncionario.addEventListener("click",()=>{
    console.log("ola")
    window.location.href = `/funcionarios/empresa/${clienteId}/cadastro`
})


const btneditar = document.getElementById("btn-editar")
btneditar.addEventListener("click",()=>{
    window.location.href = `/funcionarios/atualizar/${clienteId}`
})

function abrirModalExcluir(id = null, nome = ''){
    const modalElement = document.getElementById('modalExcluirFuncionario')
    const nomeElement = document.getElementById('modal-nome-funcionario')

    if (nomeElement && nome) {
        nomeElement.textContent = nome
    }

    if (modalElement) {
        const modal = bootstrap.Modal.getOrCreateInstance(modalElement)
        modal.show()
    }
}

async function confirmarExclusao(){
    try {
        const response = await fetch(`/funcionarios/${funcionarioId}`, {
            method: 'DELETE'
        })
        const data = await response.json()
        if (!response.ok) {
            throw new Error(data.erro)
        }
        window.location.href = `/funcionarios/empresa/${clienteId}?msg=${data.msg}`
    } catch (error) {
        window.location.href = `/funcionarios/empresa/${clienteId}?error=${error.msg}`
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('search-funcionario')
    if (input) {
        input.addEventListener('input', aplicarFiltroFuncionarios)
    }
})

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