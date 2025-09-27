import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { delay } from 'rxjs';
import { features } from '../../interface/feature';


@Component({
  selector: 'app-feature',
  standalone: true,
  imports: [],
  templateUrl: './feature.component.html',
  styleUrl: './feature.component.css'
})
export class FeatureComponent {

  myFeatures : features[]=[

    {
      img:'img/feature-1.png',
      delay:'0.1s',
      title:'Best Chef',
      content:`Sed amet tempor amet sit kasd sea lorem dolor ipsum elitr dolor amet kasd
                        elitr duo vero amet amet stet`,

      icon:'bi-arrow-right',
    
    },
    {
      img:'img/feature-2.png',
      delay:'0.3s',
      title:'Menu Variations',
      content:`Sed amet tempor amet sit kasd sea lorem dolor ipsum elitr dolor amet kasd
                        elitr duo vero amet amet stet`,

      icon:'bi-arrow-right',
    },

    {
      img:'img/feature-3.png',
      delay:'0.5s',
      title:'Healthy Food',
      content:`Sed amet tempor amet sit kasd sea lorem dolor ipsum elitr dolor amet kasd
                        elitr duo vero amet amet stet`,

      icon:'bi-arrow-right',
    }
  ]
  featureContent ={
    title:'30% Discount',
    subtitle:'For This Summer',
    link:'Order Now',
    delay :'0.1s'
  }

}
