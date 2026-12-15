const newpedidobtn = document.getElementById('newpedido')
const btnback = document.getElementById("back")
const cliente_id = btnback.dataset.clienteId
let idDeletarPedido = null
let idEditarPedido = null

newpedidobtn.addEventListener('click', function(){
    window.location.href = '/pedidos/cadastrarPedido'
})

function fecharAviso(){
    document.getElementById('modalAviso').style.display = 'none'
}

function deletarPedido(id){
    idDeletarPedido = id
    document.getElementById('modalConfirm').style.display = 'flex'
}

function confirmarExclusao(){
    document.getElementById('modalConfirm').style.display = 'none'
    fetch(`/pedidos/deletar/${idDeletarPedido}`,{
        method: 'DELETE'
    })
        .then(response => response.text())
        .then(html => {
        document.body.innerHTML = html;
        })
        .catch(error => {
        console.error('Erro ao deletar cliente:', error);
        document.getElementById('avisoMensagem').textContent = 'Erro ao deletar cliente';
        document.getElementById('modalAviso').style.display = 'flex';
        });
}


function fecharModal(){
    document.getElementById('modalConfirm').style.display = 'none'
}

async function editarPedido(id){
    idEditarPedido = await id
    window.location.href = `/pedidos/editar/${idEditarPedido}/cliente/${cliente_id}`
    
}

function detalhesPedido(id){
    window.location.href = `/pedidos/detalhes/${id}`
}

btnback.addEventListener("click",()=>{
    window.location.href = `/clientes/detalhes/${cliente_id}`
})

