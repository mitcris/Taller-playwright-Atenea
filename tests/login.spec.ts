import { test, expect } from '@playwright/test';
import { PaginaLogin } from '../pages/paginaLogin';

let paginaLogin: PaginaLogin;

test('Tc8 - Login exitoso', async ({ page }) => {
  paginaLogin = new PaginaLogin(page); //declarando la nueva instancia

  await paginaLogin.visitarPaginaLogin();
  await paginaLogin.logueoExitoso('qa_rodrick_dare@hotmail.com', 'RKhTE0Tywm50pR5');
});
