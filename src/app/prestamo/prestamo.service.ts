import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Prestamo } from './model/Prestamo';
import { PrestamoPage } from './model/PrestamoPage';
import { PrestamoSearchDto } from './model/PrestamoSearchDto';

@Injectable({
  providedIn: 'root',
})
export class PrestamosService {
  private baseUrl = 'http://localhost:8080/prestamo';

  constructor(private http: HttpClient) {}

  getPrestamos(filterDto: PrestamoSearchDto): Observable<PrestamoPage> {
    return this.http.post<PrestamoPage>(this.baseUrl + '/search', filterDto);
  }

  save(prestamo: Prestamo): Observable<void> {
    let url = this.baseUrl;

    const body = { ...prestamo };

    if (body.fechaprestamo) {
      body.fechaprestamo = this.fixDate(body.fechaprestamo);
    }
    if (body.fechadevolucion) {
      body.fechadevolucion = this.fixDate(body.fechadevolucion);
    }

    if (prestamo.id != null) {
      url += '/' + prestamo.id;
      return this.http.put<void>(url, body);
    } else {
      return this.http.post<void>(url, body);
    }
  }

  private fixDate(date: Date): Date {
    const newDate = new Date(date);
    newDate.setMinutes(newDate.getMinutes() - newDate.getTimezoneOffset());
    return newDate;
  }

  deletePrestamo(idPrestamo: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${idPrestamo}`);
  }
}
