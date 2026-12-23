document.addEventListener("DOMContentLoaded",async function(){
    mascara()
    const form = document.getElementById("form-cadastro")
    const funcionarioId = +form.dataset.funcionarioId
    const clienteId = form.dataset.clienteId
    form.addEventListener("submit",(e)=>{
        e.preventDefault()
        const dados = {
            cliente_id:clienteId,
            funcionario_id:funcionarioId,
            nome:document.getElementById("nome").value,
            telefone:document.getElementById("telefone").value
        }
        atualizarFuncionario(dados,clienteId)
    })
})

async function atualizarFuncionario(dados){
    const response = await fetch(`/funcionarios`,{
        method: 'PUT',
        headers:{
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest'
        },
        body: JSON.stringify(dados)
    })
    if(response.redirected){
        window.location.assign(response.url)
    }
}

function voltar(){
    const cliente_id = document.getElementById("form-cadastro").dataset.clienteId
    window.location.href = `/funcionarios/empresa/${cliente_id}`
}

function mascara() {

    //Mascara campo nome

    const inputname = document.getElementById('nome')
    inputname.addEventListener('input', function () {
        // Remove tudo que não for letra ou espaço
        this.value = this.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');

        // Substitui múltiplos espaços por apenas um
        this.value = this.value.replace(/\s{2,}/g, ' ');

        // Remove espaço no início
        this.value = this.value.replace(/^\s+/, '');

    })

    inputname.addEventListener('blur', function () {
        this.value = this.value.replace(/\s+$/, ''); // remove espaços no final
    });

    //Mascara campo telefone

    const telefoneinput = document.getElementById('telefone')
    if (telefoneinput) {
        IMask(telefoneinput, {
            mask: '(00) 00000-0000'
        })
    }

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