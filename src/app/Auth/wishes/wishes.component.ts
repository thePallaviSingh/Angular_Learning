import { Component } from '@angular/core';
import { trigger, transition, animate, keyframes, style } from '@angular/animations';

@Component({
  selector: 'app-wishes',
  standalone: true,
  imports: [],
  templateUrl: './wishes.component.html',
  styleUrl: './wishes.component.css',
  animations: [
    trigger('fadeBounce', [
      transition(':enter', [
        animate(
          '1500ms ease-out',
          keyframes([
            style({ opacity: 0, transform: 'translateY(-50px)', offset: 0 }),
            style({ opacity: 1, transform: 'translateY(0)', offset: 0.7 }),
            style({ transform: 'translateY(-10px)', offset: 0.85 }),
            style({ transform: 'translateY(0)', offset: 1.0 }),
          ])
        )
      ])
    ])
  ]
})
export class WishesComponent {
name: string = 'Divya';
  wishMessage: string = `🎉 Happy Birthday, ${this.name}! 🎂`;
  extraMessage: string = "Wishing you clean code, zero bugs, infinite success, and lots of cake! 🎈💻";
}


