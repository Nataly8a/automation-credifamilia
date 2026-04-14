Cypress.Commands.add("safeType", (selector, texto) => {
  cy.get(selector).scrollIntoView( { block: "center" } ).should('be.visible')
  cy.get(selector).click({ force: true }).clear({ force: true });
  cy.get(selector).type(texto, { force: true });
  cy.get(selector).should('exist')
})

Cypress.Commands.add("safeClick", (selector) => {
  cy.get(selector)
    .scrollIntoView()
    .should('be.visible')
    .click({ force: true })
})

Cypress.Commands.add("safeSelect", (selector,listaSelector, option) => {
  cy.get(selector).scrollIntoView().should('be.visible').click()
  cy.get(listaSelector).contains(option).should('be.visible').click();
})

Cypress.Commands.add("safeCheck", (selector) => {
  cy.get(selector)
    .scrollIntoView()
    .should('be.visible')
    .click()
})

Cypress.Commands.add("safeAssertText", (selector, expectedText) => {
  cy.get(selector)
    .scrollIntoView()
    .should('be.visible')
    .should('contain.text', expectedText)
})

Cypress.Commands.add("safeAssertLength", (selector, expectedLength) => {
  cy.get(selector)
    .scrollIntoView()
    .should('be.visible')
    .should('have.length', expectedLength)
})      

Cypress.Commands.add("clickLink", (label) => {
  cy.contains('a', label)
    .scrollIntoView()
    .should('be.visible')
    .click();
});