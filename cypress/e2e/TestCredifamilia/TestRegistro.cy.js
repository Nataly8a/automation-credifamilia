import registroCliente from "../../page/registroCliente"

describe ("Pruebas del registro", () => {

    beforeEach(() => {
        cy.visit("https://portalclientes.credifamilia.com/MyAccountWeb/login")
    })  


    it ("Ingresar al formulario de registro e ingresar informacion al formulario dando click en continuar", () => {
        

        registroCliente.ingresarFormRegistro()
        
        registroCliente.ingresarInfoAlFormulario({
            tipoDocumento: "CC",
            numeroDocumento: "123456789",
            numeroProducto: "987654321"
        })
        registroCliente.continuarButtonClick()
        
    })

    it ("Ingresar al formulario de registro e ingresar informacion al formulario dando click en Ya tengo una cuenta", () => {
      registroCliente.ingresarFormRegistro()
        
        registroCliente.ingresarInfoAlFormulario({
            tipoDocumento: "CC",
            numeroDocumento: "123456789",
            numeroProducto: "987654321"
        })
        registroCliente.yaTengoUnaCuentaButtonClick()
    })

})