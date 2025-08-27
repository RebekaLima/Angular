import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sexto-componente',
  imports: [CommonModule],
  templateUrl: './sexto-componente.html',
  styleUrl: './sexto-componente.css'
})

export class SextoComponente {

  lista:String[]=['Aprovado',
    'Reprovado',
    'Aprovado'
  ];

  media:number=3;

  nomes:string[] = ['Ralf', 'Angelica', 'Danilo', 'Camila'];

  linguagem:string = 'HTML';
}