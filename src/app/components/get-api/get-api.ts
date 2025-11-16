import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-get-api',
  imports: [],
  templateUrl: './get-api.html',
  styleUrl: './get-api.css'
})
export class GetApi implements OnInit{
  userList: any = [];
  constructor(private htpp: HttpClient) {

  }
  ngOnInit(): void {
    this.htpp.get('https://jsonplaceholder.typicode.com/users').subscribe((res: any) => {
      if(res) {
        this.userList = res;
      }
    })
  }
}
