import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { PrestamoEditComponent } from '../prestamo-edit/prestamo-edit.component';
import { PrestamosService } from '../prestamo.service';
import { Prestamo } from '../model/Prestamo';
import { DialogConfirmationComponent } from '../../core/dialog-confirmation/dialog-confirmation.component';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { PrestamoSearchDto } from '../model/PrestamoSearchDto';

import { Cliente } from '../../client/model/client';
import { ClienteService } from '../../client/client.service';
import { GameService } from '../../game/game.service';
import { Game } from '../../game/model/game';

@Component({
  selector: 'app-prestamos-list',
  standalone: true,
  imports: [
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatPaginatorModule,
    MatDatepickerModule,
    MatNativeDateModule,
  ],
  templateUrl: './prestamo-list.component.html',
  styleUrls: ['./prestamo-list.component.scss'],
})
export class PrestamoListComponent implements OnInit {
  pageNumber = 0;
  pageSize = 10;
  totalElements = 0;
  clients: Cliente[] = [];
  games: Game[] = [];

  filterClientes: Cliente;
  filterGames: Game;
  filterDate: Date;

  filterDto: PrestamoSearchDto = new PrestamoSearchDto();

  dataSource = new MatTableDataSource<Prestamo>();
  displayedColumns: string[] = ['id', 'gamename', 'clientname', 'fechaprestamo', 'fechadevolucion', 'action'];

  constructor(
    private prestamosService: PrestamosService,
    private clienteService: ClienteService,
    private gameService: GameService,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.clienteService.getClientes().subscribe((clients) => (this.clients = clients));
    this.gameService.getGames().subscribe((games) => (this.games = games));
    this.onSearch();
    this.filterDto.pageable = {
      pageNumber: this.pageNumber,
      pageSize: this.pageSize,
      sort: [{ property: 'id', direction: 'ASC' }],
    };
  }

  onCleanFilter(): void {
    this.filterClientes = null;
    this.filterGames = null;
    this.filterDate = null;
    this.onSearch();
  }

  onSearch(): void {
    this.pageNumber = 0;
    this.loadPage();
  }

  loadPage(event?: PageEvent) {
    if (event != null) {
      this.pageSize = event.pageSize;
      this.pageNumber = event.pageIndex;
    }

    this.filterDto.gameId = this.filterGames ? this.filterGames.id : null;
    this.filterDto.clientId = this.filterClientes ? this.filterClientes.id : null;
    this.filterDto.date = this.filterDate ? this.filterDate : null;

    this.filterDto.pageable = {
      pageNumber: this.pageNumber,
      pageSize: this.pageSize,
      sort: [{ property: 'id', direction: 'ASC' }],
    };

    this.prestamosService.getPrestamos(this.filterDto).subscribe((data) => {
      this.dataSource.data = data.content;
      this.pageNumber = data.pageable ? data.pageable.pageNumber : data.number;
      this.totalElements = data.totalElements;
    });
  }

  createPrestamos() {
    const dialogRef = this.dialog.open(PrestamoEditComponent, {
      data: {},
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPage();
      }
    });
  }

  editPrestamos(prestamo: Prestamo) {
    const dialogRef = this.dialog.open(PrestamoEditComponent, {
      data: { prestamo: prestamo },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPage();
      }
    });
  }

  deletePrestamos(prestamo: Prestamo) {
    const dialogRef = this.dialog.open(DialogConfirmationComponent, {
      data: {
        title: 'Eliminar préstamo',
        description: 'Atención, si borra el préstamo se perderán sus datos.<br> ¿Desea eliminar el préstamo?',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.prestamosService.deletePrestamo(prestamo.id).subscribe(() => {
          this.loadPage();
        });
      }
    });
  }
}
