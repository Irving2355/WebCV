import { Component, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Menu {
  menuActivo = false;

  toggleMenu(): void {
    this.menuActivo = !this.menuActivo;
  }
}
