import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-post-data',
  imports: [FormsModule],
  templateUrl: './post-data.html',
  styleUrl: './post-data.css'
})
export class PostData {
  userObj = {
    userId: 0,
    id: 0,
    title: "",
    body: ""
  };
  constructor(private http: HttpClient) {

  }

  onSave() {
    debugger
    this.http.put('https://jsonplaceholder.typicode.com/posts', this.userObj).subscribe((res: any) => {
      if (res) {
        alert("Data saved Successfully");
        this.userObj = {
          userId: 0,
          id: 0,
          title: "",
          body: ""
        };
      } else {
        alert('Something went wrong');
      }
    })
  }
}
