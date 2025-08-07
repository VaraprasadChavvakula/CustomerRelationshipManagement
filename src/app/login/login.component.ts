import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthserviceService } from '../authservice.service';
import { response } from 'express';
 
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  showErrors: boolean = false;
  emailError: string = '';
  passwordError: string = '';
  isSignDivVisible: boolean = false;
 
  constructor(private fb: FormBuilder,private authservice:AuthserviceService, private router: Router) {
    this.loginForm = this.fb.group({
      email: [null,[Validators.email]],
      password: [null,[Validators.minLength(8), Validators.maxLength(14)]]
    });
  }
 
  get email() {
    return this.loginForm.get('email');
  }
 
  get password() {
    return this.loginForm.get('password');
  }
 
  onlogin() {
    this.showErrors = true;
    this.emailError = '';
    this.passwordError = '';
    if (this.loginForm.valid){
      const user = this.loginForm.value
    
      this.authservice.login(user).subscribe(response =>{
        console.log('login succesful',response);
        
        this.router.navigateByUrl('dashboard');
      }
    
    );

  }
 
   
   else {
      if (this.email?.invalid) {
        this.emailError = 'Invalid email format.';
      }
      if (this.password?.invalid) {
        if (this.password.errors?.['minlength']) {
          this.passwordError = 'Password must be at least 8 characters.';
        } else if (this.password.errors?.['maxlength']) {
          this.passwordError = 'Password cannot exceed 14 characters.';
        }
      }
    }
  }
}


// import { Component } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { Router } from '@angular/router';
 
// @Component({
//   selector: 'app-login',
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.css']
// })
// export class LoginComponent {
//   loginForm: FormGroup;
//   showErrors: boolean = false;
//   emailError: string = '';
//   passwordError: string = '';
//   isSignDivVisible: boolean = false;
 
//   constructor(private fb: FormBuilder, private router: Router) {
//     this.loginForm = this.fb.group({
//       email: ['', [Validators.email]],
//       password: ['', [Validators.minLength(8), Validators.maxLength(14)]]
//     });
//   }
 
//   get email() {
//     return this.loginForm.get('email');
//   }
 
//   get password() {
//     return this.loginForm.get('password');
//   }
 
//   onLogin() {
//     this.showErrors = true;
//     this.emailError = '';
//     this.passwordError = '';
 
//     if (this.loginForm.valid) {
     
//       this.router.navigateByUrl('dashboard');
//     } else {
//       if (this.email?.invalid) {
//         this.emailError = 'Invalid email format.';
//       }
//       if (this.password?.invalid) {
//         if (this.password.errors?.['minlength']) {
//           this.passwordError = 'Password must be at least 8 characters.';
//         } else if (this.password.errors?.['maxlength']) {
//           this.passwordError = 'Password cannot exceed 14 characters.';
//         }
//       }
//     }
//   }
// }   
      
      
     
// //     } else {
// //       if (this.email?.invalid) {
// //         this.emailError = 'Invalid email format.';

// //       }
// //       if (this.password?.invalid) {
// //         if (this.password.errors?.['minlength']) {
// //           this.passwordError = 'Password must be at least 8 characters.';
// //         } else if (this.password.errors?.['maxlength']) {
// //           this.passwordError = 'Password cannot exceed 14 characters.';
// //         }
// //       }

// //     }
// //   }
// // }



// // import { Component, OnInit} from '@angular/core';

// // import { FormControl, FormGroup, Validators } from '@angular/forms';



// // import { Router } from '@angular/router';
// // import { response } from 'express';
// // import { AuthserviceService } from '../authservice.service';




// // @Component({
// //   selector: 'app-login',
// //   templateUrl: './login.component.html',
// //   styleUrl: './login.component.css'
// // })
// // export class LoginComponent implements OnInit{

// //   loginForm:FormGroup;

  

  
// //   constructor(private authService:AuthserviceService, private router:Router){

// //   }

// //   ngOnInit(){

// //     this.loginForm = new FormGroup({

// //       email:new FormControl(null,[Validators.required,Validators.email]),
// //       password:new FormControl(null,[Validators.required,Validators.minLength(8)])

// //     })


// //   }

// //   Onlogin(){
// //     if (this.loginForm.valid){
// //     const user = this.loginForm.value
  
// //     this.authService.login(user).subscribe(response =>{
// //       console.log('login succesful',response);
      
// //       this.router.navigateByUrl('dashboard');
 
// //   }
  
  
// //   );
 
       
      
// //      }
// //     //  else{
// //     //    alert('please fill all the fields')
 
// //     //  
// //   }

    
    



// // }
