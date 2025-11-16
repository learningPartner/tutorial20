import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-crud',
  imports: [FormsModule],
  templateUrl: './crud.html',
  styleUrl: './crud.css'
})
export class Crud implements OnInit {
  vendorList: any = [];
  vendorObj = {
    vendorId: 0,
    vendorName: '',
    contactNo: '',
    emailId: ''
  };
  constructor(private http: HttpClient) {


  }

  ngOnInit(): void {
   this.getVendorList();
  }
  getVendorList() {
       this.http.get('https://api.freeprojectapi.com/api/BusBooking/GetBusVendors').subscribe((res: any) => {
      if (res) {
        this.vendorList = res;
      }
    })
  }
  onSaveRecord() {
    this.http.post('https://api.freeprojectapi.com/api/BusBooking/PostBusVendor', this.vendorObj).subscribe((res: any) => {
      if (res) {
        alert("Vendor info saved");
         this.getVendorList();
      }
    })
  }
}
