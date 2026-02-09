import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InversionistaService } from '../../services/inversionista.service';

@Component({
  selector: 'app-inversionistas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inversionistas.component.html'
})
export class InversionistasComponent implements OnInit {

  nombre = '';
  apellido = '';
  inversion = 0;
  lista: any[] = [];

  constructor(private service: InversionistaService) {}

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.service.listar().subscribe(res => this.lista = res);
  }

  crear() {
    this.service.crear({
      nombre: this.nombre,
      apellido: this.apellido,
      inversion: this.inversion
    }).subscribe(() => this.cargar());
  }
}
