import { Component, OnInit } from '@angular/core';

import { EmployeeServiceService } from '../employee-service.service';
import { Employee } from '../../Employee';
import { Router } from '@angular/router';


interface Column {
    field: string;
    header: string;
}

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit{
    employees!: Employee[];

    cols!: Column[];

    

    constructor(private employeeserviceservice: EmployeeServiceService,private router:Router) {}

    goToaddemployee() {
        this.router.navigate(['dashboard/addemployee']);
      }

    ngOnInit() {
        this.employeeserviceservice.getAllEmployees().subscribe((data) => {
            this.employees = data;
        });

        this.cols = [
            { field: 'id', header: 'Id' },
            { field: 'name', header: 'Name' },
            { field: 'email', header: 'Email' },
            { field: 'mobileNumber', header: 'MobileNumber' },
            { field: 'employmentCode', header: 'EmployementCode' },
        ];
    }
}
