import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { DialogConfirmationComponent } from 'src/app/core/dialog-confirmation/dialog-confirmation.component';
import { AuthorEditComponent } from '../author-edit/author-edit.component';
import { AuthorService } from '../author.service';
import { Author } from '../model/author';

@Component({
  selector: 'app-author-list',
  templateUrl: './author-list.component.html',
  styleUrls: ['./author-list.component.scss'],
})
export class AuthorListComponent implements OnInit {
  pageNumber = 0;
  pageSize = 10;
  totalElements = 0;

  dataSource = new MatTableDataSource<Author>();
  private allAuthors: Author[] = [];
  displayedColumns: string[] = ['id', 'name', 'nationality', 'action'];

  constructor(
    private authorService: AuthorService,
    public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.authorService.getAllAuthors().subscribe((authors) => {
      this.allAuthors = authors ?? [];
      this.totalElements = this.allAuthors.length;
      this.applyPage();
    });
  }

  loadPage(event?: PageEvent) {
    if (event != null) {
      this.pageNumber = event.pageIndex;
      this.pageSize = event.pageSize;
    }

    this.applyPage();
  }

  private applyPage(): void {
    const start = this.pageNumber * this.pageSize;
    const end = start + this.pageSize;
    this.dataSource.data = this.allAuthors.slice(start, end);
  }

  createAuthor() {
    const dialogRef = this.dialog.open(AuthorEditComponent, {
      data: {},
    });

    dialogRef.afterClosed().subscribe((result) => {
      this.ngOnInit();
    });
  }

  editAuthor(author: Author) {
    const dialogRef = this.dialog.open(AuthorEditComponent, {
      data: { author: author },
    });

    dialogRef.afterClosed().subscribe((result) => {
      this.ngOnInit();
    });
  }

  deleteAuthor(author: Author) {
    const dialogRef = this.dialog.open(DialogConfirmationComponent, {
      data: {
        title: 'Eliminar autor',
        description: 'Atención si borra el autor se perderán sus datos.<br> ¿Desea eliminar el autor?',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.authorService.deleteAuthor(author.id).subscribe((result) => {
          this.ngOnInit();
        });
      }
    });
  }
}
