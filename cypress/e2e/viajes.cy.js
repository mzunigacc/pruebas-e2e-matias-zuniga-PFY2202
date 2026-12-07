const APP_PATH = "/pruebas-e2e-matias-zuniga-PFY2202/";

describe("Rutas del Mundo - Pruebas E2E", () => {
  beforeEach(() => {
    cy.visit(APP_PATH);
  });

  it("1. Muestra el inicio y permite navegar al catálogo", () => {
    cy.contains("h1", "Tu próximo destino comienza aquí")
      .should("be.visible");

    cy.get('nav[aria-label="Navegación principal"]')
      .contains("Destinos")
      .should("be.visible");

    cy.contains("a", "Explorar destinos").click();

    cy.location("pathname")
      .should("eq", `${APP_PATH}destinos`);

    cy.contains("h1", "Destinos disponibles")
      .should("be.visible");
  });

  it("2. Carga los destinos desde la API REST simulada", () => {
    cy.contains("a", "Explorar destinos").click();

    cy.get('section[aria-label="Catálogo de destinos"]')
      .should("be.visible")
      .within(() => {
        cy.contains("París").should("be.visible");
        cy.contains("Tokio").should("be.visible");
        cy.contains("Río de Janeiro").should("be.visible");
        cy.contains("Roma").should("be.visible");
      });
  });

  it("3. Consulta el detalle y las opciones de viaje", () => {
    cy.contains("a", "Explorar destinos").click();

    cy.get('section[aria-label="Catálogo de destinos"]')
      .find('a[href$="/destinos/paris"]')
      .first()
      .click();

    cy.location("pathname")
      .should("eq", `${APP_PATH}destinos/paris`);

    cy.contains("h1", "París").should("be.visible");

    cy.contains("h2", "Actividades populares")
      .should("be.visible");

    cy.contains("Visitar la Torre Eiffel")
      .should("be.visible");

    cy.contains("h2", "Opciones para tu viaje")
      .should("be.visible");

    cy.get('section[aria-label="Vuelos disponibles"]')
      .should("be.visible");

    cy.get('section[aria-label="Hoteles disponibles"]')
      .should("be.visible");

    cy.contains("a", "Volver a destinos").click();

    cy.location("pathname")
      .should("eq", `${APP_PATH}destinos`);
  });

  it("4. Muestra un error simulado y permite recuperarse", () => {
    cy.contains("a", "Explorar destinos").click();

    cy.get('section[aria-label="Catálogo de destinos"]')
      .should("be.visible");

    cy.contains("label", "Simular error del servidor")
      .find('input[type="checkbox"]')
      .check();

    cy.contains("No pudimos cargar los destinos")
      .should("be.visible");

    cy.contains("button", "Reintentar")
      .should("be.visible");

    cy.contains("label", "Simular error del servidor")
      .find('input[type="checkbox"]')
      .uncheck();

    cy.get('section[aria-label="Catálogo de destinos"]')
      .should("be.visible");

    cy.contains("París").should("be.visible");
  });
});
