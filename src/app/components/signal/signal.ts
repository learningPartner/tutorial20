import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.html',
  styleUrl: './signal.css'
})
export class Signal {
courseName: string = 'Angular';
mobileNo = 234234234324;

myFavCourseName = signal<string>("React");
courseDuration = signal(30);

fullInfo = this.courseName + this.mobileNo;

couserInfo = computed(() => this.myFavCourseName() + " -- " + this.courseDuration());

constructor() {
  this.courseName = 'Dot Net';
 
  this.myFavCourseName.set('Java');
  console.log(this.myFavCourseName())
}

}
