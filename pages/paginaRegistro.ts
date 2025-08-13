//importaciones de playwright
import { Page, Locator, expect } from '@playwright/test';

//exponiendo la clase PaginaRegistro para poder usarla en los test
export class PaginaRegistro {
  //siempre necesitamos el page para poder interactuar con la pagina
  readonly page: Page;

  //definimos los localizadores que vamos a usar
  readonly nombreInput: Locator;
  readonly apellidoInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly botonRegistrarse: Locator;

  //Variables de textos
  readonly mensajeRegistroExitoso: string;
  readonly mensajeEmailUtilizado: string;

  //constructor que recibe el page y define los localizadores
  constructor(page: Page) {
    //asignamos el page a la propiedad de la clase
    this.page = page;

    //definimos el localizador para el campo nombre
    this.nombreInput = page.getByRole('textbox', { name: 'Nombre' });
    this.apellidoInput = page.locator('[name="lastName"]');
    this.emailInput = page.getByRole('textbox', { name: 'Correo electrónico' });
    this.passwordInput = page.getByRole('textbox', { name: 'Contraseña' });
    this.botonRegistrarse = page.getByTestId('boton-registrarse');
    this.mensajeRegistroExitoso = 'Registro exitoso!'; //como solo se ve en el primer escenario no pasa nada si lo declaramos aqui o no
    this.mensajeEmailUtilizado = 'Email already in use';
  }

  //acciones asincronas, ponemos await para llamar acciones
  async visitarPaginaRegistro() {
    await this.page.goto('http://localhost:3000/signup');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async completarFormularioRegistro(
    nombre: string,
    apellido: string,
    email: string,
    contraseña: string,
  ) {
    await this.nombreInput.fill(nombre);
    await this.apellidoInput.fill(apellido);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(contraseña);
  }

  async clickBotonRegistro() {
    await this.botonRegistrarse.click();
  }

  async registrarUsuario(nombre: string, apellido: string, email: string, contraseña: string) {
    await this.completarFormularioRegistro(nombre, apellido, email, contraseña);
    await this.clickBotonRegistro();
  }
  async botonDesabilitado() {
    await expect(this.botonRegistrarse).toBeDisabled();
  }

  async noRegistrarUsuario(nombre: string, apellido: string, email: string, contraseña: string) {
    await this.completarFormularioRegistro(nombre, apellido, email, contraseña);
    await this.botonDesabilitado();
  }
}
