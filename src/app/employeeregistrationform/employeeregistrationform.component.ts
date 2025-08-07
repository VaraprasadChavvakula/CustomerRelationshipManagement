import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataService } from '../data.service';
import { DesignationserviceService } from '../designationservice.service';
import { EmployeeService } from '../employee.service';
import { Employee } from '../../Employee';




@Component({
  selector: 'app-employeeregistrationform',
  templateUrl: './employeeregistrationform.component.html',
  styleUrl: './employeeregistrationform.component.css'
})
export class EmployeeRegistrationformComponent implements OnInit {
  departments= [{name:'HR'},{name:'Security'},{name:'Kitchen'},{name:'House keeping'},{name:'Event management'},];
  designations=[{name:'Manager'},{name:'Lead'},{name:'L2'},{name:'L1'},] ;
  employeeForm!: FormGroup;

  constructor(private fb: FormBuilder,
    private dataservice:DataService,
    private designationserviceservice:DesignationserviceService,
    private employeeservice:EmployeeService) {}

  ngOnInit(): void {
    this.getDepartments();
    this.getDesignations();

    this.employeeForm = this.fb.group({
      firstname:['',[Validators.required]],
      lastname: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      mobile_number: ['', Validators.required],
      designation: ['', Validators.required],
      department: ['', Validators.required]
     
    
    });
  }
  getDepartments(): void {
    this.dataservice.getAllDepartments().subscribe((data: any[]) => {
      this.departments = data;
    });
  }

  getDesignations(): void {
    this.designationserviceservice.getAllDesignations().subscribe((data: any[]) => {
      this.designations = data;
    });
  }


  onSubmit(): void {
    if (this.employeeForm.valid) {
      console.log(this.employeeForm.value);
      const employee: Employee = this.employeeForm.value;
      this.employeeservice.addEmployee(employee).subscribe(
        response => {
          console.log('Employee added successfully', response);
        },
        error => {
          console.error('There was an error adding the employee!', error);
        }
      );
    }
  }
}
