import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type DropItem = { label: string; divider?: boolean };

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
})
export class NavbarComponent {
  // databinding
  search = '';

  // estado
  logged = false;
  active = 'Inicio';

  // links principales (horizontal)
  mainLinks = ['Inicio', 'Noticias'];

  // dropdown con tus items
  dropdownLabel = 'Guías';
  dropdownItems: DropItem[] = [
    { label: 'Inicio' },
    { label: 'Noticias' },
    { label: '', divider: true },
    { label: 'Mapa Interactivo' },
    { label: 'Guia de Amueltos' },
    { label: 'Jefes' },
    { label: 'Progreso' },
    { label: 'Check List' },
    { label: 'Builds' },
    { label: 'FAQs' },
  ];

  setActive(label: string) {
    this.active = label;
  }

  toggleLogin() {
    this.logged = !this.logged;
  }

  // directiva con filtro (se usa con *ngFor)
  get filteredDropdown(): DropItem[] {
    const q = this.search.trim().toLowerCase();
    if (!q) return this.dropdownItems;

    // mantenemos divisores solo si hay búsqueda? aquí los quitamos para claridad
    return this.dropdownItems.filter(i => !i.divider && i.label.toLowerCase().includes(q));
  }
}
