import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-if',
  imports: [],
  templateUrl: './ng-if.html',
  styleUrl: './ng-if.css'
})
export class NgIf {
  isGril: boolean = true;
  idDivVisible: boolean = false;
  isToggle = true;
  isLoggedIn = true;
  userName = 'Shivani';
  items =[1,2,4,5]
  role = 'devloperaaaaaaaaaaa';

  onCLickMe() {
    this.idDivVisible = true;
  }
  onToggle() {
    this.isToggle = !this.isToggle;
  }
  constructor() {
    // var a = 9;

    // if(a == 9) {
    //   alert('yes')
    // } else {
    //   alert('No')
    // }

  }

}
