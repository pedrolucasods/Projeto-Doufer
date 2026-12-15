const medidasContainer = document.getElementById('container-medidas')
const funcionarioId = medidasContainer.dataset.funcionarioId

function voltar(empresa_id){
    window.location.href = `/funcionarios/empresa/${empresa_id}`
}

function cadastrarMedidasPadrao(id){
    window.location.href = `/medidas/funcionarios/${id}/cadastro/padrao`
}

function cadastrarMedidasSobMedidaMasculina(id){
    window.location.href = `/medidas/funcionarios/${id}/cadastro/sob/masculina`
}

function cadastrarMedidasSobMedidaFeminina(id){
    window.location.href = `/medidas/funcionarios/${id}/cadastro/sob/feminina`
}

function atualizarMedidasPadrao(medidaId){
    window.location.href = `/medidas/funcionarios/${funcionarioId}/${medidaId}/padrao`
}

function atualizarMedidasSobMedidaFeminina(id){
    window.location.href = `/medidas/funcionarios/${funcionarioId}/${id}/sob/feminina`
}


function atualizarMedidasSobMedidaMasculina(id){
    window.location.href = `/medidas/funcionarios/${funcionarioId}/${id}/sob/masculina`
}

async function deletarMedidaSobMedidaFeminina(medida_id,funcionario_id){
     try {
        console.log(medida_id,funcionario_id)
        const dados = {tipo_medida:"sob_medida",medida_id:medida_id,funcionario_id:funcionario_id,medidas:[{sexo:"feminino"}]}
        const response = await fetch(`/medidas/funcionarios`,{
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
        window.location.href = `/medidas/funcionarios/listar/${funcionario_id}?msg=${data.msg}`
     } catch (error) {

        const erro = error
        window.location.href= `/medidas/funcionarios/listar/${funcionario_id}?error=${erro}`
     }
}

async function deletarMedidaSobMedidaMasculina(medida_id,funcionario_id){
     try {
        const dados = {tipo_medida:"sob_medida",medida_id:medida_id,funcionario_id:funcionario_id,medidas:[{sexo:"masculino"}]}
        const response = await fetch(`/medidas/funcionarios`,{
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
        window.location.href = `/medidas/funcionarios/listar/${funcionario_id}?msg=${data.msg}`
     } catch (error) {
        const erro = error
        window.location.href= `/medidas/funcionarios/listar/${funcionario_id}?error=${erro}`
     }
}

async function deletarMedidaPadrao(medidaId,funcionario_id,sexo) {
    try {
        const dados = {tipo_medida:"padrao",medida_id:medidaId,funcionario_id:funcionario_id,medidas:[{sexo:sexo}]}
        const response = await fetch(`/medidas/funcionarios`,{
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
        window.location.href = `/medidas/funcionarios/listar/${funcionario_id}?msg=${data.msg}`
     } catch (error) {
        const erro = error
        window.location.href= `/medidas/funcionarios/listar/${funcionario_id}?error=${erro}`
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
}

function abrirModalExclusaoMedida(modalId) {
    const modalElement = document.getElementById(modalId);
    if (modalElement) {
        new bootstrap.Modal(modalElement).show();
    }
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