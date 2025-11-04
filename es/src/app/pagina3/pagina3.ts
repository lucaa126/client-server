import { Component,OnInit } from '@angular/core';
import { ListService } from '../services/list-service';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagina3',
  imports: [FormsModule,CommonModule],
  templateUrl: './pagina3.html',
  styleUrl: './pagina3.css',
})
export class Pagina3 implements OnInit {
  elemento = '';
  data: any;
  constructor(private listService: ListService) {}
  aggiungi(){
    this.listService.aggiungiElemento(this.elemento).subscribe()
    this.elemento = ''
  }
  ngOnInit() {
    this.listService.getlista().subscribe(risposta => {
        this.data = Object.entries(risposta).map(([id, valore]: [string, any]) => ({ id, ...valore }));
    });
    this.refresh();
  }
  refresh() {
    this.listService.getlista().subscribe((risposta: any) => {
      // converti l'oggetto in array per *ngFor
      this.data = Object.entries(risposta || {}).map(([id, valore]: [string, any]) => ({ id, ...valore }));
    }, err => {
      console.error(err);
      this.data = [];
    });
  }
   delete(id: string) {
    this.listService.deleteElemento(id).subscribe(() => {
      this.refresh(); // ricarica la lista dopo la cancellazione
    }, err => console.error(err));
  }
}
