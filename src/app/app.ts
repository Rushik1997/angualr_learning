import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserComponent } from './user/user';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UserComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  userName = 'Rushikesh';

  changeName() {
    this.userName = 'John Doe';
  }
  message ='';
  receiveMessage(message:string){
    this.message = message;
  }
}
