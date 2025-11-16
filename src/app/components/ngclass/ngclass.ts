import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-ngclass',
  imports: [NgClass,FormsModule],
  templateUrl: './ngclass.html',
  styleUrl: './ngclass.css'
})
export class Ngclass {
  divColor: string = 'bg-primary';
  isChecked = false;
  onClickButton(color: string) {
    debugger
    this.divColor = color;
  }
}
