import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { PaginaRegistro } from '../pages/paginaregistro';

let paginaRegistro: PaginaRegistro;

test('Tc1 - Registro exitoso', async ({ page }) => {

  //Declarando constantes para el TC con datos fake, se generan por el comando faker
  const nombre = faker.person.firstName();
  const apellido = faker.person.lastName();
  const email = `qa_${faker.internet.email({firstName: nombre}).toLowerCase()}`;
  const password = faker.internet.password();

  //declarando la nueva instancia 
  paginaRegistro = new PaginaRegistro(page)

  //Pagina a buscar y datos a introducir para dar de alta al usuario
  await page.goto('http://localhost:3000/signup');
  await paginaRegistro.nombreInput.fill(nombre);
  await page.locator('[name="lastName"]').fill(apellido);
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill(email);
  await page.getByRole('textbox', { name: 'Contraseña' }).fill(password);
  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('Registro Exitoso!')).toBeVisible();
  //await page.waitForTimeout(5000);
  //Imprime los datos creados por si se necesitan usar a futuro
  console.log(`Usuario creado: ${email} / ${password}`);
});

test('Tc2 - Registro NO exitoso email duplicado', async ({ page }) => {

  //Declarando constantes para el TC con datos fake, se generan por el comando faker
  const nombre = faker.person.firstName();
  const apellido = faker.person.lastName();
  //const email = `qa_${faker.internet.email({ firstName: nombre}).toLowerCase()}`;
  const password = faker.internet.password();
  paginaRegistro = new PaginaRegistro(page)

  //Pagina a buscar y datos a introducir para dar de alta al usuario
  await page.goto('http://localhost:3000/signup');
  await paginaRegistro.nombreInput.fill(nombre);
  await page.locator('[name="lastName"]').fill(apellido);
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('mitzi.mejia.89@gmail.com');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill(password);
  await page.getByTestId('boton-registrarse').click();
  await expect(page.getByText('Email already in use')).toBeVisible();
  //await page.waitForTimeout(5000);
  //Imprime los datos creados por si se necesitan usar a futuro
  //console.log(`email ya utilizado: mitzi.mejia.89@gmail.com);
});

