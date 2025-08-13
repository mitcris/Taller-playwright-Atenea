//importaciones de playwright
import { Page, Locator, expect } from '@playwright/test';

export class PaginaDashboard {
  readonly page: Page;

  //definimos los localizadores que vamos a usar
  readonly agregarCuenta: Locator;
  readonly botonEliminar: Locator;
  readonly botonAgregarFondos: Locator;
  readonly botonEnviar: Locator;

  //constructor que recibe el page y define los localizadores
  constructor(page: Page) {
    //asignamos el page a la propiedad de la clase
    this.page = page;

    //definimos el localizador para el campo nombre
    this.agregarCuenta = page.getByTestId('tarjeta-agregar-cuenta');
    this.botonEliminar = page.getByTestId('boton-eliminar-cuenta');
    this.botonAgregarFondos = page.getByTestId('boton-agregar-fondos');
    this.botonEnviar = page.getByTestId('boton-enviar');
  }
  //acciones asincronas, ponemos await para llamar acciones
  async visitar() {
    await this.page.goto('http://localhost:3000/dashboard');
    await this.page.waitForLoadState('domcontentloaded');
  }
}
