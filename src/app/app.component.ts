import { Component, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header.component';
import { HeroComponent } from './shared/component/hero/hero.component';
import { AboutComponent } from "./shared/component/about/about.component";
import{FactsComponent} from "./shared/component/facts/facts.component"
import{FeatureComponent} from "./shared/component/feature/feature.component"
import{MenuComponent} from "./shared/component/menu/menu.component"
import{TeamComponent}from "./shared/component/team/team.component"
import { BlogComponent } from "./shared/component/blog/blog.component";
import { InstagramComponent } from "./shared/component/instagram/instagram.component";
import { FooterComponent } from "./layout/footer/footer.component";


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, RouterOutlet, HeroComponent, AboutComponent, FactsComponent, FeatureComponent, MenuComponent, TeamComponent, BlogComponent, InstagramComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements AfterViewInit {
  title = 'productStoremy';

  ngAfterViewInit() {
    const spinner = document.getElementById('spinner');
    if (spinner) {
      spinner.classList.remove('show');
    }
  }
}


