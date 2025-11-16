import { Component } from '@angular/core';

@Component({
  selector: 'app-variable',
  imports: [],
  templateUrl: './variable.html',
  styleUrl: './variable.css'
})
export class Variable {
  myFullName = 'Aarvika khangar';
  rollNo = 90;
  isIndian = true;

  studentName: string = 'Jayshree';
  accountNumber: number = 23456789;
  myDob: Date = new Date();
  isGril: boolean = true;

  empName: string;

  nameArray: string[] = [];
  rollNumberArray: number[] = [1, 2, 3, 4, 5, 6, 7, 76];
  studentArray = ['ankita', 'aarvika'];


  employeeObj = {
    name: 'lado',
    age: 2,
    gender: 'girl',
    dob: '10-3-2023'
  };

  isDataTypeKnown: any = 234234234;

  constructor() {
    this.empName = 'Rina';
  }
} 
