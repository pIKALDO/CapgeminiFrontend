import { Component, OnInit, inject } from '@angular/core';
import { Cliente } from '../model/client';
import { MatTableDataSource } from '@angular/material/table';
import { ClienteService } from '../client.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogConfirmationComponent } from '../../core/dialog-confirmation/dialog-confirmation.component';
import { ClientEditComponent } from '../client-edit/client-edit.component';

@Component({
  selector: 'app-cliente-list',
  templateUrl: './client-list.component.html',
  styleUrls: ['./client-list.component.scss'],
})
export class ClientListComponent implements OnInit {
  dataSource = new MatTableDataSource<Cliente>();
  displayedColumns: string[] = ['id', 'name', 'action'];
  private clienteService = inject(ClienteService);
  public dialog = inject(MatDialog);

  ngOnInit(): void {
    this.clienteService.getClientes().subscribe((clientes) => (this.dataSource.data = clientes));
  }

  createCliente() {
    const dialogRef = this.dialog.open(ClientEditComponent, {
      data: {},
    });

    dialogRef.afterClosed().subscribe(() => {
      this.ngOnInit();
    });
  }

  editCliente(cliente: Cliente) {
    const dialogRef = this.dialog.open(ClientEditComponent, {
      data: { cliente },
    });

    dialogRef.afterClosed().subscribe(() => {
      this.ngOnInit();
    });
  }

  deleteCliente(cliente: Cliente) {
    const dialogRef = this.dialog.open(DialogConfirmationComponent, {
      data: {
        title: `Desea realmente excluir al cliente ${cliente.name}?`,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.clienteService.deleteCliente(cliente.id).subscribe(() => {
          this.ngOnInit();
        });
      }
    });
  }
}
