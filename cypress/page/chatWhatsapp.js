class chatWhatsapp {

    whatsappButton = "#j_idt472"
    nombreInput = "#j_idt219\\:nombreInp"
    apellidoInput = "#j_idt219\\:apellidos"
    correoInput = "#j_idt219\\:correo"
    celularInput = "#j_idt219\\:telefono_input"
    montoInput = "#j_idt219\\:j_idt244_label"
    montoList = ".ui-selectonemenu-items"
    terminosCheck = "#j_idt219\\:autorizacion > div.ui-chkbox-box.ui-widget.ui-corner-all.ui-state-default"
    chatearButton = "#j_idt219\\:submitButton"
    close = "#j_idt219\\:j_idt225"
    linkVer = "#j_idt219\\:hlpAutorizacion > tbody > tr > td:nth-child(2) > span > a"

    abrirChatWhatsapp() {
        cy.safeClick(this.whatsappButton)
    }

    ingresarNombre(nombre){
        cy.safeType(this.nombreInput, nombre)
    }

    ingresarApellido(apellido){
        cy.safeType(this.apellidoInput, apellido)
    }

    ingresarCorreo(email){
        cy.safeType(this.correoInput, email)
    }

    ingresarCelular(celular){
        cy.safeType(this.celularInput, celular)
    }

    ingresarMonto(valor){
        cy.safeSelect(this.montoInput, this.montoList, valor)
    }

    checkTerminos(){
        cy.safeCheck(this.terminosCheck)
    }

    closeChatWhatsapp(){
        cy.safeClick(this.close)
    }

    botonChatear(){
        cy.safeClick(this.chatearButton)
    }

    tapLinkVer(){
        cy.clickLink(this.linkVer)
    }

}

export default new chatWhatsapp()