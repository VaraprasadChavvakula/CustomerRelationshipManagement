import { Component,OnInit } from '@angular/core';
import { FormBuilder,FormGroup,Validators } from '@angular/forms';

@Component({
  selector: 'app-employee-registration',
  templateUrl: './employee-registration.component.html',
  styleUrl: './employee-registration.component.css'
})
export class EmployeeRegistrationComponent implements OnInit {
  
  employeeForm!: FormGroup;

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.employeeForm = this.fb.group({
  
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobile_number: ['', [Validators.required, Validators.pattern('^[0-9]*$')]],
      employment_code: ['', Validators.required],
      designation_id: ['', Validators.required],
      reporter_id: ['', Validators.required],
      employee_personal_details_id: ['', Validators.required],
      created_dt: ['', Validators.required],
      created_by: ['', Validators.required],
      updated_dt: [''],
      updated_by: [''],
      is_deleted: [false],
      version: [''],
      password:['',Validators.required]
    });
  }

  onSubmit() {
    if (this.employeeForm.valid) {
      console.log(this.employeeForm.value);
      
    }
  }
}
