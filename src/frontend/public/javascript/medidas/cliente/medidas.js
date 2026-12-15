const medidasContainer = document.getElementById('container-medidas')
const clienteId = medidasContainer.dataset.clienteId

function voltar(id){
    window.location.href = `/clientes/detalhes/${id}`
}

function atualizarMedidasSobMedidaFeminina(id){
    window.location.href = `/medidas/clientes/${clienteId}/${id}/sob/feminina`
}

function atualizarMedidasSobMedidaMasculina(id){
    window.location.href = `/medidas/clientes/${clienteId}/${id}/sob/masculina`
}

function atualizarMedidasPadrao(medidaId){
    window.location.href = `/medidas/clientes/${clienteId}/${medidaId}/padrao`
}

function cadastrarMedidasSobMedidaFeminina(id){
    window.location.href = `/medidas/clientes/${id}/cadastro/sob/feminina`
}

function cadastrarMedidasSobMedidaMasculina(id){
    window.location.href = `/medidas/clientes/${id}/cadastro/sob/masculina`
}

function cadastrarMedidasPadrao(id){
    window.location.href = `/medidas/clientes/${id}/cadastro/padrao`
}

function abrirModalSobMedidaFeminina(){
    const modalElement = document.getElementById("meumodal")
    const modal = new bootstrap.Modal(modalElement)

    modal.show()
}

function abrirModalSobMedidaMasculina(){
    const modalElement = document.getElementById("meumodalmasculino")
    const modal = new bootstrap.Modal(modalElement)

    modal.show()
}

function abrirModalpadrao(){
    const modalElement = document.getElementById("meumodalpadrao")
    const modal = new bootstrap.Modal(modalElement)

    modal.show()
}

async function deletarMedidaSobMedidaFeminina(medida_id){
     try {
        const dados = {tipo_medida:"sob_medida",medida_id:medida_id,cliente_id:+clienteId,medidas:[{sexo:"feminino"}]}
        const response = await fetch(`/medidas/clientes`,{
            method:"DELETE",
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(dados)
        })
        const data = await response.json()
        if(!response.ok){
            throw new Error(data.erro)
        }
        window.location.href = `/medidas/clientes/listar/${clienteId}?msg=${data.msg}`
     } catch (error) {
        window.location.href= `/medidas/clientes/listar/${clienteId}?error=${error}`
     }
}

async function deletarMedidaSobMedidaMasculina(medida_id){
     try {
        const dados = {tipo_medida:"sob_medida",medida_id:medida_id,cliente_id:+clienteId,medidas:[{sexo:"masculino"}]}
        const response = await fetch(`/medidas/clientes`,{
            method:"DELETE",
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(dados)
        })
        const data = await response.json()
        if(!response.ok){
            throw new Error(data.erro)
        }
        window.location.href = `/medidas/clientes/listar/${clienteId}?msg=${data.msg}`
     } catch (error) {
        window.location.href= `/medidas/clientes/listar/${clienteId}?error=${error}`
     }
}

async function deletarMedidaPadrao(medidaId,sexo) {
    try {
        const dados = {tipo_medida:"padrao",medida_id:medidaId,cliente_id:+clienteId,medidas:[{sexo:sexo}]}
        const response = await fetch(`/medidas/clientes`,{
            method:"DELETE",
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(dados)
        })
        const data = await response.json()
        if(!response.ok){
            throw new Error(data.erro)
        }
        window.location.href = `/medidas/clientes/listar/${clienteId}?msg=${data.msg}`
     } catch (error) {
        window.location.href= `/medidas/clientes/listar/${clienteId}?error=${error}`
     }
}

function alternarTipoSobMedida(tipo) {
    const tag = document.getElementById('tagTipoSobMedida');
    const femSection = document.getElementById('sob-medida-feminina');
    const mascSection = document.getElementById('sob-medida-masculina');
    const infoFem = document.getElementById('info-feminina');
    const infoMasc = document.getElementById('info-masculina');
    const actionsFem = document.getElementById('actions-feminina');
    const actionsMasc = document.getElementById('actions-masculina');
    const adicionaButtons = document.querySelectorAll('.btn-adicionar-sob-medida');
    if (tag) {
        tag.textContent = tipo === 'feminina' ? 'Feminina' : 'Masculina';
    }

    if (femSection && mascSection) {
        femSection.style.display = tipo === 'feminina' ? 'block' : 'none';
        mascSection.style.display = tipo === 'masculina' ? 'block' : 'none';
    }

    if (infoFem && infoMasc) {
        infoFem.style.display = tipo === 'feminina' ? 'flex' : 'none';
        infoMasc.style.display = tipo === 'masculina' ? 'flex' : 'none';
    }

    if (actionsFem && actionsMasc) {
        actionsFem.style.display = tipo === 'feminina' ? 'flex' : 'none';
        actionsMasc.style.display = tipo === 'masculina' ? 'flex' : 'none';
    }

    adicionaButtons.forEach((btnAdicionar) => {
        if (tipo === 'feminina') {
            btnAdicionar.setAttribute('onclick', `cadastrarMedidasSobMedidaFeminina(${clienteId})`);
            btnAdicionar.innerHTML = '<i class="fas fa-plus"></i> Adicionar Feminina';
        } else {
            btnAdicionar.setAttribute('onclick', `cadastrarMedidasSobMedidaMasculina(${clienteId})`);
            btnAdicionar.innerHTML = '<i class="fas fa-plus"></i> Adicionar Masculina';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const select = document.getElementById('selectTipoSobMedida');
    if (select) {
        alternarTipoSobMedida(select.value);
    }
});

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