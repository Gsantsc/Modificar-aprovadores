Cypress.Commands.add('alterarRegraHierarquia', (payload) => {
  cy.request({
    method: 'POST',
    url: `${Cypress.env('baseUrl')}/alterarRegraHierarquia/`,
    headers: {
      Authorization: Cypress.env('authToken'),
      'Content-Type': 'application/json',
    },
    body: payload,
    failOnStatusCode: false,
  });
});
