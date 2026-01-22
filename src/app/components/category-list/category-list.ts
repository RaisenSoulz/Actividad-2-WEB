import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-list.html',
  styleUrls: ['./category-list.css']
})
export class CategoryListComponent {
  @Input() title: string = 'CATEGORIAS';

  @Input() categories: string[] = [
    'ARMAS',
    'MAPAS',
    'JEFES',
    'ALMAS',
    'IMAGENES'
  ];

  @Input() selectedCategory: string = '';
  @Output() selectedCategoryChange = new EventEmitter<string>();

  selectCategory(category: string) {
    this.selectedCategory = category;
    this.selectedCategoryChange.emit(category);
  }
}
