import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add',
  standalone: true,
  imports: [CommonModule],
  template: `<h1>Add Page (Protected)</h1>`
})
export class AddComponent {}
