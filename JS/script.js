function abrir_modal() {
    let modal = document.querySelector(".modal")
    let janelaEscura = document.querySelector(".janela_escura")

    modal.style.visibility="visible"
    janelaEscura.style.visibility="visible"
}

function fechar_modal() {
    let modal = document.querySelector(".modal")
    let janelaEscura = document.querySelector(".janela_escura")

    modal.style.visibility="hidden"
    janelaEscura.style.visibility="hidden"
}