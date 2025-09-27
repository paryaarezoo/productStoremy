import { Component } from '@angular/core';
import { BlogPost, blogIntro} from '../../interface/blog'


@Component({
  selector: 'app-blog',
  standalone: true,
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent {
  blogIntro:blogIntro={
    delay:'0.1s',
    title:'Our Blog',
    maintitle:'Latest Articles From Food Blog',
  }


  blogPosts: BlogPost[] = [
    {
      img: 'img/menu-3.jpg',
      day: '01',
      month: 'January',
      year: '2045',
      title: 'Sed amet tempor amet sit kasd sea lorem',
      delay: '0.1s'
    },
    {
      img: 'img/menu-5.jpg',
      day: '01',
      month: 'January',
      year: '2045',
      title: 'Sed amet tempor amet sit kasd sea lorem',
      delay: '0.3s'
    },
    {
      img: 'img/menu-7.jpg',
      day: '01',
      month: 'January',
      year: '2045',
      title: 'Sed amet tempor amet sit kasd sea lorem',
      delay: '0.5s'
    }
  ];
}
