import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.css']
})
export class TodosComponent implements OnInit {
  userId!: number;
  todos: any[] = [];
  filteredTodos: any[] = [];

  constructor(private http: HttpClient, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.userId = +params['userId'];
      if (this.userId) this.loadTodos();
    });
  }

  loadTodos() {
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/todos')
      .subscribe(res => {
        this.todos = res;
        this.filteredTodos = this.todos.filter(t => t.userId === this.userId);
      });
  }
}
