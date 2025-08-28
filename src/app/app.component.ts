import { Component } from '@angular/core';
import { HeaderComponent } from './common/header/header.component';
import { SidebarComponent } from './common/sidebar/sidebar.component';
import { DashboardComponent } from './Auth/dashboard/dashboard.component';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, SidebarComponent, DashboardComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',


 
})
export class AppComponent {
  title = 'next';
  hideLayout = false;
  constructor(private readonly router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      // List of routes where you want to hide sidebar/header
      const hiddenRoutes = ['/auth/register', '/auth/login', '/auth/dashboard', '/auth/wish']; // Add more routes here
      this.hideLayout = hiddenRoutes.includes(event.url);
    });
  }
  // No template HTML here; keep only TypeScript code.
}
