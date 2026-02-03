import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PrestamosService } from '../prestamo.service';
import { Prestamo } from '../model/Prestamo';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { forkJoin } from 'rxjs';

import { Cliente } from '../../client/model/client';
import { Game } from '../../game/model/game';
import { ClienteService } from '../../client/client.service';
import { GameService } from '../../game/game.service';

@Component({
  selector: 'app-prestamo-edit',
  standalone: true,
  imports: [
    MatButtonModule,
    MatIconModule,
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
  ],
  templateUrl: './prestamo-edit.component.html',
  styleUrls: ['./prestamo-edit.component.scss'],
})
export class PrestamoEditComponent implements OnInit {
  prestamo: Prestamo;
  clients: Cliente[] = [];
  games: Game[] = [];
  errorMessage = '';
  constructor(
    private clienteService: ClienteService,
    private gameService: GameService,
    public dialogRef: MatDialogRef<PrestamoEditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private prestamoService: PrestamosService
  ) {}

  ngOnInit(): void {
    if (this.data?.prestamo) {
      this.prestamo = Object.assign({}, this.data.prestamo);
    } else {
      this.prestamo = new Prestamo();
    }

    forkJoin({
      games: this.gameService.getGames(),
      clients: this.clienteService.getClientes(),
    }).subscribe(({ games, clients }) => {
      this.games = games;
      this.clients = clients;
    });
  }

  compareObjects(o1: any, o2: any): boolean {
    if (o1 && o2 && o1.id && o2.id) {
      return o1.id === o2.id;
    }
    return o1 === o2;
  }

  onSave() {
    this.errorMessage = '';
    this.prestamoService.save(this.prestamo).subscribe({
      next: () => {
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error('Error completo:', err);
        if (err.error && err.error.message) {
          this.errorMessage = err.error.message;
        } else if (typeof err.error === 'string') {
          this.errorMessage = err.error;
        } else if (err.message) {
          this.errorMessage = err.message;
        } else {
          this.errorMessage = 'Ha ocurrido un error desconocido. Revise los datos.';
        }
      },
    });
  }

  onClose() {
    this.dialogRef.close();
  }
}
