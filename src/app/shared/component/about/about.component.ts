import { Component } from '@angular/core';


interface AboutFeature {
  img: string;
  title: string;
  content: string;
  delay: string;
}
@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {

  image= {
    img:'img/about-round.jpg',
    img2:'img/about.jpg',
    delay:'0.1s'
  }

  aboutText = {
    subtitle: 'About Us',
    title: 'Cooking Together With The Expert',
    description: `Nonumy erat diam duo labore clita. Sit magna ipsum dolor sed ea duo at ut. Tempor sit
                  lorem sit magna ipsum duo. Sit eos dolor ut sea rebum, diam sea rebum lorem kasd ut ipsum dolor est
                  ipsum. Et stet amet justo amet clita erat, ipsum sed at ipsum eirmod labore lorem.`,
    delay: '0.2s',
    descDelay: '0.3s'
  };
  
 features: AboutFeature[] = [
    {
      img: 'img/feature-1.png',
      title: 'Master Chefs',
      content: `Tempor erat elitr at rebum at at clita aliquyam consetetur. Diam dolor diam ipsum et, tempor
                voluptua sit consetetur sit. Aliquyam diam amet diam et eos sadipscing labore.`,
      delay: '0.4s'
    },
    {
      img: 'img/feature-3.png',
      title: 'Quality Food',
      content: `Tempor erat elitr at rebum at at clita aliquyam consetetur. Diam dolor diam ipsum et, tempor
                voluptua sit consetetur sit. Aliquyam diam amet diam et eos sadipscing labore.`,
      delay: '0.5s'
    }
  ];
}