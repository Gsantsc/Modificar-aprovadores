describe('API - Alterar Regra de Hierarquia', () => {
  let payload;

  beforeEach(() => {
    cy.fixture('alterar_regra').then((data) => {
      payload = data;
    });
  });

  it('Deve alterar regra com sucesso', () => {
    cy.alterarRegraHierarquia(payload).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('mensagem');
    });
  });

  it('Deve falhar com payload inválido', () => {
    const invalidPayload = { ...payload, codigo_regra: null };
    cy.alterarRegraHierarquia(invalidPayload).then((response) => {
      expect(response.status).to.be.oneOf([400, 422]);
    });
  });
});
