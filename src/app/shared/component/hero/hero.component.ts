import { Component } from '@angular/core';
import { HeroItem } from '../../interface/hero';


@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css'],
  standalone: true
})
export class HeroComponent {
  title = 'John Doe';

  items: HeroItem[] = [
    {
      img: 'img/hero-2.jpg',
      text: `Diam dolor diam ipsum et, tempor voluptua sit consetetur sit. Aliquyam diam amet diam et eos
      sadipscing labore. Clita erat ipsum et lorem et sit, sed stet no labore lorem sit. Sanctus clita duo
      justo et tempor consetetur takimata eirmod.`,
      icon: 'bi-arrow-down',
      delay: '0.1s'
    },
    {
      img: 'img/hero-3.jpg',
      text: `Diam dolor diam ipsum et, tempor voluptua sit consetetur sit. Aliquyam diam amet diam et eos
      sadipscing labore. Clita erat ipsum et lorem et sit, sed stet no labore lorem sit. Sanctus clita duo
      justo et tempor consetetur takimata eirmod.`,
      icon: 'bi-arrow-up',
      delay: '0.5s'
    },
    {
      img:'img/hero-1.jpg',
      text: `Diam dolor diam ipsum et, tempor voluptua sit consetetur sit. Aliquyam diam amet diam et eos
      sadipscing labore. Clita erat ipsum et lorem et sit, sed stet no labore lorem sit. Sanctus clita duo
      justo et tempor consetetur takimata eirmod.`,
      delay: '0.3s'

    },
  ];
}
