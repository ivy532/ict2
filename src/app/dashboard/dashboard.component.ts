import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {

  student: any = {};
  editMode = false;

  ngOnInit() {
    this.student = JSON.parse(localStorage.getItem('student') || '{}');
  }

  edit() {
    this.editMode = true;
  }

  update() {
    localStorage.setItem('student', JSON.stringify(this.student));
    this.editMode = false;
    alert('Updated Successfully');
  }

  delete() {
    localStorage.removeItem('student');
    alert('Deleted Successfully');
    location.reload();
  }
}
