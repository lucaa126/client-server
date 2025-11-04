import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root',
})
export class ListService {
   private listaBase = (environment.firebaseDB.endsWith('/') ? environment.firebaseDB : environment.firebaseDB + '/') + 'lista';
  private firebaseDB = environment.firebaseDB + 'lista.json';
  constructor(private http: HttpClient) {}
  aggiungiElemento(elemento: string) {
    const nuovoElemento = { nome: elemento };
    return this.http.post(this.firebaseDB, nuovoElemento);
  }
  getlista() {
    return this.http.get(this.firebaseDB);
  }
  deleteElemento(id: string) {
    return this.http.delete(`${this.listaBase}/${id}.json`);
  }

}
