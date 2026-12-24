function voltar(){
    window.location.href = '/pedidos'
}

document.querySelectorAll("[data-item-id]").forEach((button) => {
    button.addEventListener("click", () => {
        window.location.href = `/itens-pedidos/detalhes/${button.dataset.itemId}`
    })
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