import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);
  protected readonly title = signal('frontend');
  protected message = signal('');

  ngOnInit(): void {
    this.http.get<{ message: string }>('http://localhost:3000/api/message').subscribe((data) => {
      this.message.set(data.message);
    });
  }
}
