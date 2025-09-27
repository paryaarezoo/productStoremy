import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';


interface NavItem {
  label: string;
  link: string;
  active?: boolean;
  children?: NavItem[];
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {

  logo = {
    title: 'Chefer',
    icon: 'fa-utensils',
    link: '/home'
  };

  contact = {
    email: 'info@example.com',
    phone: '+012 345 6789'
  };

  mobile = {
    link: '#',
    logo: 'fa-utensils'
  }

  navItems: NavItem[] = [
    { label: 'Home', link: '/home', active: true },
    { label: 'About', link: '/about' },
    { label: 'Menu', link: '/menu' },
    { label: 'Chefs', link: '/team' },
    {
      label: 'Pages', link: '#', children: [
        { label: 'Features', link: '/feature' },
        { label: 'Blog Post', link: '/blog' },
        { label: 'Testimonial', link: '/testimonial' },
        { label: '404 Error', link: '/404' }
      ]
    },

    { label: 'contact', link: '/contact' }
  ];

  socials = [
    { icon: 'fab fa-facebook-f', link: 'https://facebook.com' },
    { icon: 'fab fa-twitter', link: 'https://twitter.com' },
    { icon: 'fab fa-linkedin-in', link: 'https://linkedin.com' },
  ];
}
