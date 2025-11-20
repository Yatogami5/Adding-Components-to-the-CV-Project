import { Component } from '@angular/core';
import { HeaderComponent } from './header/header';
import { SkillsComponent } from './skills/skills';
import { FooterComponent } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [HeaderComponent, SkillsComponent, FooterComponent]
})
export class AppComponent {
  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
