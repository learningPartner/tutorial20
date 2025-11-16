import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {
 // one way data binding
 // interpolation , property binding, event binding
 
 myName: string = 'Aarvika Jogi';
 rollNumber = 20;

 minlength = 5;

onClick() {
  alert('This is my event binding example');
}
onBlur() {
  confirm('Blur event example')
}

 // two way data binding
 // ng-model

 textBoxValue = 'Aarvika Jogi';
}
