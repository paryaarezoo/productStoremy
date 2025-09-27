import { Component } from '@angular/core';
import { delay } from 'rxjs';
import { MenuHeader, menulist, MenuItem1, MenuItem2 } from '../../interface/menu';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {

  menuHeader:MenuHeader ={
    lable:'Our Menu',
    title:'Hands Craft More Than Meals',
    delay:'0.1s'
  }
  menuUl: menulist[]=[
    {
      title:'Breakfast',
    },
    {
      title:'Lunch',
    },
    {
      title:'Dinner',
    },
  ]

  menuItem1:MenuItem1[]=[
    {
      delay:'0.1s',
      img:'img/menu-1.jpg',
      title:'BBQ Chicken',
    },
    {
      delay:'0.2s',
      img:'img/menu-2.jpg',
      title:'Grilled Salmon',
    },
    {
      delay:'0.3s',
      img:'img/menu-3.jpg',
      title:'Roasted Beef',
    },
    {
      delay:'0.4s',
      img:'img/menu-4.jpg',
      title:'Pasta & Meatballs',
    },
    {
      delay:'0.5s',
      img:'img/menu-5.jpg',
      title:'Garlic Butter Salmon',
    },
    {
      delay:'0.6s',
      img:'img/menu-6.jpg',
      title:'BBQ Chicken',
    },
    {
      delay:'0.7s',
      img:'img/menu-7.jpg',
      title:'Roasted Beef',
    },
    {
      delay:'0.8s',
      img:'img/menu-8.jpg',
      title:'Pasta & Meatballs',
    }
  ]

  menuItem2:MenuItem2[]=[
    {
      img:'img/menu-2.jpg"',
      title:'Grilled Salmon',

    },
    {
      img:'img/menu-3.jpg',
      title:'Roasted Beef',
    },
    {
      img:"img/menu-4.jpg",
      title:'Pasta & Meatballs',

    },
    {
      img:'img/menu-5.jpg',
      title:'Garlic Butter Salmon',
    
    },
    {
      img:'img/menu-6.jpg',
      title:'BBQ Chicken',
    },
    {
      img:'img/menu-7.jpg',
      title:'Roasted Beef',
    },
    {
      img:'img/menu-8.jpg',
      title:'Pasta & Meatballs',
    },
    {
      img:'img/menu-1.jpg',
      title:'BBQ Chicken',
    }

  ]

}
