import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamictable',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dynamictable.component.html',
  styleUrl: './dynamictable.component.css'
})
export class DynamictableComponent {
  columns = [
    { header: 'Name', field: 'name', width: '20%' },
    { header: 'Description', field: 'description', width: '30%' },
    { header: 'Priority', field: 'priority', width: '15%' },
    { header: 'Status', field: 'status', width: '15%' }
  ];

  data = [
    { name: 'Finance', description: 'Finance related category', priority: 'High', status: 'Active' },
    { name: 'HR', description: 'Human Resources', priority: 'Medium', status: 'Inactive' },
    { name: 'IT', description: 'Information Technology', priority: 'Critical', status: 'Active' },
    { name: 'Marketing', description: 'Marketing and Sales', priority: 'Low', status: 'Pending' }
  ];

  actions = [
    { name: 'edit', label: 'Edit', class: 'btn btn-primary' },
    { name: 'delete', label: 'Delete', class: 'btn btn-danger' }
  ];

  showActions = true;

  constructor() {}

  onAction(actionName: string, rowData: any) {
    console.log('Action:', actionName);
    console.log('Row Data:', rowData);
  }

  getColumnValue(row: any, field: string) {
    return row[field];
  }
}
