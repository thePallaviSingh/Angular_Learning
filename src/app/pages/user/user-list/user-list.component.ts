import { Component } from '@angular/core';
import { DynamictableComponent } from '../../../common/dynamictable/dynamictable.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [DynamictableComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent {
constructor(){}

}
