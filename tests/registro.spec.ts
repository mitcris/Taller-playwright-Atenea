import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { PaginaRegistro } from '../pages/paginaregistro';

let paginaRegistro: PaginaRegistro;

test('Tc1 - Registro exitoso', async ({ page }) => {
  const nombre = faker.person.firstName(); //Declarando constantes para el TC con datos fake, se generan por el comando faker
  const apellido = faker.person.lastName();
  const email = `qa_${faker.internet.email({ firstName: nombre }).toLowerCase()}`;
  const password = faker.internet.password();

  paginaRegistro = new PaginaRegistro(page); //declarando la nueva instancia

  await paginaRegistro.visitarPaginaRegistro(); //Pagina a buscar y datos a introducir para dar de alta al usuario
  await paginaRegistro.registrarUsuario(nombre, apellido, email, password);
  await expect(page.getByText(paginaRegistro.mensajeRegistroExitoso)).toBeVisible();
});

test('Tc2 - Registro NO exitoso email duplicado', async ({ page }) => {
  const nombre = faker.person.firstName();
  const apellido = faker.person.lastName();
  const password = faker.internet.password();
  paginaRegistro = new PaginaRegistro(page);

  await paginaRegistro.visitarPaginaRegistro();
  await paginaRegistro.registrarUsuario(nombre, apellido, 'mitzi.mejia.89@gmail.com', password);
  await expect(page.getByText(paginaRegistro.mensajeEmailUtilizado)).toBeVisible();
});

test('Tc3 - Registro NO exitoso, Nombre faltante', async ({ page }) => {
  const nombre = faker.person.firstName();
  const apellido = faker.person.lastName();
  const email = `qa_${faker.internet.email({ firstName: nombre }).toLowerCase()}`;
  const password = faker.internet.password();
  paginaRegistro = new PaginaRegistro(page);

  await paginaRegistro.visitarPaginaRegistro();
  await paginaRegistro.noRegistrarUsuario('', apellido, email, password);
});

test('Tc4 - Registro NO exitoso, apellido faltante', async ({ page }) => {
  const nombre = faker.person.firstName();
  const apellido = faker.person.lastName();
  const email = `qa_${faker.internet.email({ firstName: nombre }).toLowerCase()}`;
  const password = faker.internet.password();
  paginaRegistro = new PaginaRegistro(page);

  await paginaRegistro.visitarPaginaRegistro();
  await paginaRegistro.noRegistrarUsuario(nombre, '', email, password);
});

test('Tc5 - Registro NO exitoso, email faltante', async ({ page }) => {
  const nombre = faker.person.firstName();
  const apellido = faker.person.lastName();
  const email = `qa_${faker.internet.email({ firstName: nombre }).toLowerCase()}`;
  const password = faker.internet.password();
  paginaRegistro = new PaginaRegistro(page);

  await paginaRegistro.visitarPaginaRegistro();
  await paginaRegistro.noRegistrarUsuario(nombre, apellido, '', password);
});

test('Tc6 - Registro NO exitoso, Password faltante', async ({ page }) => {
  const nombre = faker.person.firstName();
  const apellido = faker.person.lastName();
  const email = `qa_${faker.internet.email({ firstName: nombre }).toLowerCase()}`;
  const password = faker.internet.password();
  paginaRegistro = new PaginaRegistro(page);

  await paginaRegistro.visitarPaginaRegistro();
  await paginaRegistro.noRegistrarUsuario(nombre, apellido, email, '');
});

test('Tc7 - Validar se muestra la pagina del login despues de crear usuario', async ({ page }) => {
  const nombre = faker.person.firstName();
  const apellido = faker.person.lastName();
  const email = `qa_${faker.internet.email({ firstName: nombre }).toLowerCase()}`;
  const password = faker.internet.password();
  paginaRegistro = new PaginaRegistro(page);

  await paginaRegistro.visitarPaginaRegistro();
  await paginaRegistro.registrarUsuario(nombre, apellido, email, password);
  await expect(page.getByText(paginaRegistro.mensajeRegistroExitoso)).toBeVisible();
  await page.waitForURL('http://localhost:3000/login');
  await page.waitForTimeout(5000);
});
