import { Component, OnInit, inject } from '@angular/core';
import { Cliente } from '../model/client';
import { ClienteService } from '../client.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-cliente-edit',
  templateUrl: './client-edit.component.html',
  styleUrls: ['./client-edit.component.scss'],
})
export class ClientEditComponent implements OnInit {
  cliente: Cliente;
  public dialogRef = inject(MatDialogRef<ClientEditComponent>);
  public data = inject(MAT_DIALOG_DATA) as { cliente: Cliente };
  private clienteService = inject(ClienteService);

  ngOnInit(): void {
    this.cliente = this.data.cliente != null ? this.data.cliente : new Cliente();
  }

  onSave() {
    this.clienteService.saveCliente(this.cliente).subscribe(() => {
      this.dialogRef.close();
    });
  }

  onClose() {
    this.dialogRef.close();
  }
}
