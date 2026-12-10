const btnback = document.getElementById('back')
btnback.addEventListener('click', function(){
    window.location.href = '/clientes/'
})

const btnpedidos = document.getElementById("btn-pedidos-cliente")
const clienteId = btnpedidos.dataset.clienteId
btnpedidos.addEventListener("click",()=>{
    window.location.href = `/pedidos/PedidosCliente/${clienteId}`
})

function voltar(){
    window.location.href = "/clientes"
}

function listarFuncionarios(id){
    let cliente_id = sessionStorage.setItem('clienteId',id)
    window.location.href = `/funcionarios/empresa/${id}`
}

function listarMedidas(id){
    let cliente_id = sessionStorage.setItem('clienteId',id)
    window.location.href = `/medidas/clientes/listar/${id}`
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

