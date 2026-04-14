import simuladorCDT from "../../page/simuladorCDT"

describe ("Pruebas del simulador de CDT", () => {

    beforeEach(() => {
        cy.visit("/")
        //cy.contains("Calcula tu rendimiento con nuestro simulador de CDT").scrollIntoView()
})

it ("Verificacion de UI", () => {
    simuladorCDT.verificarTextoUI({
        titulo: "Calcula tu rendimiento con nuestro simulador de CDT",
        valor: "Valor de mi inversión",
        requerido: "*"
    })
    simuladorCDT.verificarBotonesUI({
        simular: "Simular",
        abrir: "ABRIR CDT"
    })
    simuladorCDT.verificarImputIngresarMonto()
    simuladorCDT.verificarTabla(1, {
        f1: "Plazo",
        f2: "Tasa", 
        f3: "Retefuente",   
        f4: "Rendimientos antes de retefuente",
        f5: "Mi inversión + rendimientos netos"
    })

})

it ("Simular un CDT ingresando el valor minimo permitido", () => {
    simuladorCDT.scrollToSimulador()
    simuladorCDT.ingresarMonto("1.000.000")
    simuladorCDT.clickSimular()
    //simuladorCDT.validarResultadoCorrecto("2000000", "$4.384")
})

it ("Simular un CDT ingresando el valor maximo permitido", () => {
    simuladorCDT.scrollToSimulador()
    simuladorCDT.ingresarMonto("250.000.000")
    simuladorCDT.clickSimular()
})

//it ("Simular un CDT boton abrir CDT", () => {

//})
})