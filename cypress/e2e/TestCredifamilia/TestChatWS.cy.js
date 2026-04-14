import chatWhatsapp from "../../page/chatWhatsapp"

describe ("Pruebas del simulador de CDT", () => {

    beforeEach(() => {
        cy.visit("/")
    })

    it ("El chat de WhatsApp se abre correctamente", () => {
    chatWhatsapp.abrirChatWhatsapp()
    })

    it ("ingresar informacion en los inputs y abrir el chat", () => {
    chatWhatsapp.abrirChatWhatsapp()
    chatWhatsapp.ingresarNombre("Juan")
    cy.get(chatWhatsapp.nombreInput).invoke("val").should("contain", "Juan")

    chatWhatsapp.ingresarApellido("Perez")
    chatWhatsapp.ingresarCorreo("juan.perez@example.com")
    chatWhatsapp.ingresarCelular("3001234567")
    chatWhatsapp.ingresarMonto("Entre $100.000 y $999.999")
    chatWhatsapp.checkTerminos()
    chatWhatsapp.botonChatear()
    })

    it ("Seleccionar el link Ver", () => {
    chatWhatsapp.abrirChatWhatsapp()    
    chatWhatsapp.TapLinkVer
    })

})