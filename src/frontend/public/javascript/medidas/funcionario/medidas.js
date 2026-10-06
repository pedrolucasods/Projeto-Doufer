function voltar(empresa_id){
    window.location.href = `/funcionarios/empresa/${empresa_id}`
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