import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DynamictableComponent } from '../../../common/dynamictable/dynamictable.component';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [DynamictableComponent],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css'
})
export class CategoryListComponent {

}
