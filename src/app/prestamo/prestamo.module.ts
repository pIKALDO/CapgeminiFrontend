import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrestamoListComponent } from './prestamo-list/prestamo-list.component';
import { PrestamoEditComponent } from './prestamo-edit/prestamo-edit.component';

@NgModule({
  declarations: [],
  imports: [CommonModule, PrestamoListComponent, PrestamoEditComponent],
  exports: [PrestamoListComponent],
})
export class PrestamoModule {}
