import { Component } from '@angular/core';
import{ Contact, Social, LinkSection } from '../../shared/interface/footer';


@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  contacts: Contact[] = [
    { icon: 'bi bi-geo-alt', text: '123 Street, New York, USA' },
    { icon: 'bi bi-envelope-open', text: 'infoexample.com' },
    { icon: 'bi bi-telephone', text: '+012 345 67890' },
  ];

  socials: Social[] = [
    { icon: 'fab fa-twitter', link: '#' },
    { icon: 'fab fa-facebook-f', link: '#' },
    { icon: 'fab fa-linkedin-in', link: '#' },
    { icon: 'fab fa-instagram', link: '#' },
  ];

  links: LinkSection[] = [
    {
      title: 'Quick Links',
      items: [
        { label: 'Home', href: '#' },
        { label: 'About Us', href: '#' },
        { label: 'Food Menu', href: '#' },
        { label: 'Our Chefs', href: '#' },
        { label: 'Latest Blog', href: '#' },
        { label: 'Contact Us', href: '#' },
      ]
    },
    {
      title: 'More Links',
      items: [
        { label: 'Home', href: '#' },
        { label: 'About Us', href: '#' },
        { label: 'Food Menu', href: '#' },
        { label: 'Our Chefs', href: '#' },
        { label: 'Latest Blog', href: '#' },
        { label: 'Contact Us', href: '#' },
      ]
    }
  ];

  copyright = {
    site: 'Your Site Name',
    distributor: 'ThemeWagon',
    distributorLink: 'https://themewagon.com'
  };

  designer = {
    name: 'HTML Codex',
    link: 'https://htmlcodex.com'
  };
}
