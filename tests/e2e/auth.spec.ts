import { test, expect } from '@playwright/test';

test.describe('Auth pages', () => {
  test('login page renders accessible form', async ({ page }) => {
    await page.goto('/login');

    await expect(
      page.getByRole('heading', { name: 'Acceso' }),
    ).toBeVisible();
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByLabel('Contraseña')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Enviar' })).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Registrate' }),
    ).toHaveAttribute('href', '/register');
  });

  test('shows validation errors for empty login submit', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('button', { name: 'Enviar' }).click();

    await expect(page.getByText('Email is required')).toBeVisible();
  });

  test('validates typed login values before submitting', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('test@example.com');
    await page.getByLabel('Contraseña').fill('12345');
    await page.getByRole('button', { name: 'Enviar' }).click();

    await expect(
      page.getByText('Password must be more than 6 characters'),
    ).toBeVisible();
  });

  test('register page renders accessible form', async ({ page }) => {
    await page.goto('/register');

    await expect(
      page.getByRole('heading', { name: 'Crear cuenta' }),
    ).toBeVisible();
    await expect(page.getByLabel('Nombre')).toBeVisible();
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByLabel('Contraseña')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Enviar' })).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Inicia sesión' }),
    ).toHaveAttribute('href', '/login');
  });

  test('shows validation errors for empty registration submit', async ({ page }) => {
    await page.goto('/register');
    await page.getByRole('button', { name: 'Enviar' }).click();

    await expect(page.getByText('Name is required')).toBeVisible();
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();
  });

  test('validates typed registration values before submitting', async ({ page }) => {
    await page.goto('/register');
    await page.getByLabel('Nombre').fill('Test user');
    await page.getByLabel('Email').fill('test@example.com');
    await page.getByLabel('Contraseña').fill('12345');
    await page.getByRole('button', { name: 'Enviar' }).click();

    await expect(
      page.getByText('Password must be more than 6 characters'),
    ).toBeVisible();
  });
});
