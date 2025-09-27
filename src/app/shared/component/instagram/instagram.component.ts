import { Component } from '@angular/core';
import { InstaItem } from '../../interface/instagram';


@Component({
  selector: 'app-instagram',
  standalone: true,
  templateUrl: './instagram.component.html',
  styleUrls: ['./instagram.component.css']
})
export class InstagramComponent {
  instaItems: InstaItem[] = [
    { img: 'img/menu-2.jpg', delay: '0.1s' },
    { img: 'img/menu-3.jpg', delay: '0.2s' },
    { img: 'img/menu-4.jpg', delay: '0.3s' },
    { img: 'img/menu-5.jpg', delay: '0.4s' },
    { img: 'img/menu-6.jpg', delay: '0.5s' },
    { img: 'img/menu-7.jpg', delay: '0.6s' }
  ];
}
