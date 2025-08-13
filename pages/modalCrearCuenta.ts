//importaciones de playwright
import { Page, Locator, expect } from '@playwright/test';

export class ModalCrearCuenta {
  readonly page: Page;

  //definimos los localizadores que vamos a usar
  readonly tipoDeCuentaCombobox: Locator;
  readonly opcionDebito: Locator;
  readonly montoInicialInput: Locator;
  readonly botonCrearCuenta: Locator;

  //constructor que recibe el page y define los localizadores
  constructor(page: Page) {
    //asignamos el page a la propiedad de la clase
    this.page = page;
    this.tipoDeCuentaCombobox = this.page.getByRole('combobox', { name: 'Tipo de cuenta *' });
    this.opcionDebito = this.page.getByRole('option', { name: 'Débito' });
    this.montoInicialInput = this.page.getByRole('spinbutton', { name: 'Monto inicial *' });
    this.botonCrearCuenta = this.page.getByTestId('boton-crear-cuenta');
  }
}
