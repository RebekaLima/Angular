import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quinto-componente',
  imports: [CommonModule],
  templateUrl: './quinto-componente.html',
  styleUrl: './quinto-componente.css'
})
export class QuintoComponente {
  condicao:boolean = false;
  lista:string[] =['Aprovado','Reprovado','Recuperação'];
};
