import { Component, EventEmitter, SimpleChanges, OnChanges, input, output } from "@angular/core";

@Component({
    selector: 'app-user',
    templateUrl: './user.html',
    styleUrl: './user.css'
})
export class UserComponent {

  name =input<string>();
  userClicked = output<string>();

  ngOnChanges(changes: SimpleChanges) {
    console.log('Changes detected:', changes);
  }

    sendMessage() {
        this.userClicked.emit(`Hello from ${this.name()}`);   
    }
}