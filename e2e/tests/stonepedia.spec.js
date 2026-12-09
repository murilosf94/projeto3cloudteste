const { test, expect } = require('@playwright/test');

test.describe('Testes E2E - StonePedia', () => {
  test('1. Deve carregar a página e exibir as gemas iniciais do banco', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('h1')).toHaveText('StonePedia');
    await expect(page.locator('#tabela-gemas')).toContainText('Rubi');
    await expect(page.locator('#tabela-gemas')).toContainText('Esmeralda');
  });

  test('2. Deve cadastrar uma nova gema pelo formulário e depois excluí-la', async ({ page }) => {
    await page.goto('/');

    // Aceita automaticamente o popup de confirmação (confirm) ao clicar em Excluir
    page.on('dialog', (dialog) => dialog.accept());

    // Preenche o formulário e insere a gema
    await page.fill('#nome', 'Diamante');
    await page.fill('#cor', 'Transparente');
    await page.click('button[type="submit"]');

    // Confirma que a nova gema apareceu na tabela
    const linhaDiamante = page.locator('#tabela-gemas tr', { hasText: 'Diamante' });
    await expect(linhaDiamante).toBeVisible();
    await expect(linhaDiamante).toContainText('Transparente');

    // Clica em Excluir na linha do Diamante e confirma que sumiu
    await linhaDiamante.locator('button.delete-btn').click();
    await expect(linhaDiamante).toHaveCount(0);
  });
});