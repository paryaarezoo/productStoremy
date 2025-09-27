import { Component } from '@angular/core';
import { facts } from '../../interface/facts';

@Component({
  selector: 'app-facts',
  standalone: true,
  templateUrl: './facts.component.html',
  styleUrl: './facts.component.css'
})
export class FactsComponent {

  myFacts : facts[]=[
    {
      icon:'fa-star',
      title:'Years',
      number:'1234',
      delay:'0.1s',
    },
    {
      icon:'fa-users',
      title:'Clients',
      number:'1234',
      delay:'0.2s',

    },
    {
      icon:'fa-check',
      title:'Awards',
      number:'1234',
      delay:'0.3s',
    },

    {
      icon:'fa-mug-hot',
      title:'Events',
      number:'1234',
      delay:'0.4s',
    }

  ]

}
