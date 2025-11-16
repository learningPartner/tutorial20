import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ngfor',
  imports: [NgClass,FormsModule],
  templateUrl: './ngfor.html',
  styleUrl: './ngfor.css'
})
export class Ngfor {
  nameArray = ['Ram','Rohit','Virat','Sachin','Dhoni'];
  studentArray = [
  {
    id: 1,
    name: "Aarav Sharma",
    age: 15,
    grade: "10th",
    subjects: ["Math", "Science", "English"],
    isActive: true
  },
  {
    id: 2,
    name: "Priya Patel",
    age: 16,
    grade: "11th",
    subjects: ["Physics", "Chemistry", "Biology"],
    isActive: true
  },
  {
    id: 3,
    name: "Rahul Mehta",
    age: 14,
    grade: "9th",
    subjects: ["Math", "History", "Geography"],
    isActive: false
  },
  {
    id: 4,
    name: "Simran Kaur",
    age: 15,
    grade: "10th",
    subjects: ["English", "Economics", "Math"],
    isActive: true
  },
  {
    id: 5,
    name: "Vikram Singh",
    age: 17,
    grade: "12th",
    subjects: ["Physics", "Math", "Computer Science"],
    isActive: true
  },
  {
    id: 6,
    name: "Neha Gupta",
    age: 14,
    grade: "9th",
    subjects: ["Biology", "Chemistry", "English"],
    isActive: false
  },
  {
    id: 7,
    name: "Rohan Das",
    age: 15,
    grade: "10th",
    subjects: ["Math", "Science", "Physical Education"],
    isActive: true
  },
  {
    id: 8,
    name: "Ananya Nair",
    age: 16,
    grade: "11th",
    subjects: ["History", "Economics", "English"],
    isActive: true
  },
  {
    id: 9,
    name: "Karan Verma",
    age: 17,
    grade: "12th",
    subjects: ["History", "Economics", "English"],
    isActive: true
  }];
  constructor() {
  //  for (let index = 0; index < array.length; index++) {
  //   const element = array[index];
    
  //  }
    
  }
  isCheck  = false;
}
