class simuladorCDT {

  monto = "[id=\"simuladorForm:inversion_input\"]"
  inputMonto = "#simuladorForm\\:inversion_hinput"
  simularButton = "#simuladorForm > div.simulator > div.simulator_movil > div > div > div:nth-child(3) > div"
  tituloSimulador = ".HowMuchBor"
  textValor = "#simuladorForm\\:j_idt260 > span.ui-outputlabel-label"
  textRequerido = "#simuladorForm\\:j_idt260 > span.ui-outputlabel-rfi"
  tabla = ".col-md-12"
  tablaResultados = "table thead"
  filasResultados = "#simuladorForm\\:resultado > div > div > div > div > table > tbody > tr"
  botonAbrirCDT = "#simuladorForm > div:nth-child(4) > a"
  validarResultadoLabelNotification = ".ui-messages-info-detail" 
  tablaRetefuente = "#simuladorForm\\:resultado > div > div > div > div > table > tbody > tr > td:nth-child(3)"

  scrollToSimulador() {
    cy.contains("Calcula tu rendimiento con nuestro simulador de CDT").scrollIntoView()
  }

  verificarTextoUI(data){
    cy.safeAssertText(this.tituloSimulador, data.titulo)
    cy.safeAssertText(this.textValor, data.valor)
    cy.safeAssertText(this.textRequerido, data.requerido)
  }

  verificarBotonesUI(data){
    cy.safeAssertText(this.simularButton, data.simular)
    cy.safeAssertText(this.botonAbrirCDT, data.abrir)
  }

  verificarImputIngresarMonto() {
    cy.get(this.monto).should("exist").and("have.attr", "inputmode", "numeric")
  }

  verificarTabla(numeroFilas, data){
    cy.safeAssertLength(this.filasResultados, numeroFilas)
    cy.get(this.tabla).should('exist')  
    cy.safeAssertText(this.tablaResultados, data.f1, data.f2, data.f3, data.f4, data.f5) 
  }

  ingresarMonto(valor) {
    cy.safeType(this.monto, valor)
  }

  clickSimular() {
    cy.safeClick(this.simularButton)
  }

  validarResultadoCorrecto(valor, texto) {
    cy.get(this.inputMonto).should("have.value", valor)
    cy.safeAssertText(this.tablaRetefuente, texto)

  }

  validarResultadoLabelNotification(value) {
    cy.get(this.validarResultadoLabelNotification).should("have.value", value)
  }
}

export default new simuladorCDT()