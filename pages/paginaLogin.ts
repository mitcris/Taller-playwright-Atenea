//importaciones de playwright
import { Page, Locator, expect } from '@playwright/test';

export class PaginaLogin {
  readonly page: Page;

  //definimos los localizadores que vamos a usar
  readonly email: Locator;
  readonly password: Locator;
  readonly botonIniciarSesion: Locator;
  readonly linkRegistrarse: Locator;
  readonly botonCrearCuenta: Locator;

  readonly loginExitoso: string;

  //constructor que recibe el page y define los localizadores
  constructor(page: Page) {
    //asignamos el page a la propiedad de la clase
    this.page = page;

    //definimos el localizador para el campo nombre
    this.email = page.getByRole('textbox', { name: 'Correo electrónico' });
    this.password = page.getByRole('textbox', { name: 'Contraseña' });
    this.botonIniciarSesion = page.getByTestId('boton-login');
    this.linkRegistrarse = page.getByTestId('link-registrarse-login');
    this.botonCrearCuenta = page.getByTestId('boton-signup-header');
    this.loginExitoso = 'inicio de sesión exitoso';
  }

  //acciones asincronas, ponemos await para llamar acciones
  async visitarPaginaLogin() {
    await this.page.goto('http://localhost:3000/login');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async completarFormularioLogin(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
  }

  async clickBotonLogin() {
    await this.botonIniciarSesion.click();
  }

  async logueoExitoso(email: string, password: string) {
    await this.completarFormularioLogin(email, password);
    await this.clickBotonLogin();
    await expect(this.page.getByText(this.loginExitoso)).toBeVisible();
  }
}
