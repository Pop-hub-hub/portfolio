import { AfterViewInit, Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './components/home/home.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, HomeComponent, ProjectsComponent, ExperienceComponent, ContactComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit {
  title = 'Abdalrhman Mostafa | Software Engineer';

  ngAfterViewInit(): void {
    // Keep existing shared URLs usable after the move to a single-page layout.
    const legacy: Record<string, string> = { '/projects': 'work', '/experience': 'experience', '/contact': 'contact' };
    const section = window.location.hash.slice(1) || legacy[window.location.pathname.replace(/\/$/, '')];
    if (section) requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({ block: 'start' }));
  }
}
