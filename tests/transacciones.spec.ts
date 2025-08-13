import { test, expect } from '@playwright/test';
import { PaginaLogin } from '../pages/paginaLogin';
import { PaginaDashboard } from '../pages/paginaDashboard';
import { ModalCrearCuenta } from '../pages/modalCrearCuenta';

let paginaLogin: PaginaLogin;
let paginaDashboard: PaginaDashboard;
let modalCrearCuenta: ModalCrearCuenta;

test('Tc9 - Validar que el usuario pueda crear una cuenta exitosamente', async ({ page }) => {
  paginaLogin = new PaginaLogin(page); //declarando la nueva instancia
  paginaDashboard = new PaginaDashboard(page);
  modalCrearCuenta = new ModalCrearCuenta(page);

  await paginaLogin.visitarPaginaLogin();
  await paginaLogin.logueoExitoso('qa_rodrick_dare@hotmail.com', 'RKhTE0Tywm50pR5');
  await page.waitForURL('http://localhost:3000/dashboard');
  await paginaDashboard.agregarCuenta.click();
  await modalCrearCuenta.tipoDeCuentaCombobox.click();
  await modalCrearCuenta.opcionDebito.click();
  await modalCrearCuenta.montoInicialInput.fill('150');
  await modalCrearCuenta.botonCrearCuenta.click();
  await page.waitForTimeout(5000);
});
