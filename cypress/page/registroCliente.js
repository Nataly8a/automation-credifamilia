class registroCliente    {

    portalClienteButton = "div[id='navbar'] b"
    registrarmeButton = ".mat-card-footer > .row > :nth-child(1) > .mat-focus-indicator"
    tipoDocumentoSelect = "#tipo_doc"
    tipoDocumentOption = "#mat-option-2"
    numeroDocumentoInput = "[name='num_doc']"
    numeroPorductoInput = "#num_credito"
    continuarButton = "#registro > mat-card > mat-card-content > fieldset > mat-card-actions > div > div > button"
    YaTengoUnaCuentaButton = "#registro > mat-card > mat-card-footer > div > div > button"

    ingresarFormLogin() {
        cy.safeClick(this.portalClienteButton)
    } 
    
    ingresarFormRegistro(){
        cy.safeClick(this.registrarmeButton)
    }

    ingresarInfoAlFormulario(data) {
        cy.safeSelect(this.tipoDocumentoSelect, this.tipoDocumentOption, data.tipoDocumento)
        cy.safeType(this.numeroDocumentoInput, data.numeroDocumento)
        cy.safeType(this.numeroPorductoInput, data.numeroProducto)
    }

    continuarButtonClick() {
        cy.safeClick(this.continuarButton)
    }

    yaTengoUnaCuentaButtonClick() {     
    cy.safeClick(this.YaTengoUnaCuentaButton)   
    }

}

export default new registroCliente()
