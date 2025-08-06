import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  // Variável Dinâmica
  textBtn = "ENVIAR DADOS"
  
  //Método de alteração da variável dinâmica
  setTextBtn(text: string) {
    this.textBtn = text
  }

  //contador dinâmico
  count = 0

  setCount(value: number){
    this.count += value
  }


}
  