export class Employee{
    id:number
    firstName:String 
    lastName:String
    email:String 
    mobileNumber:number 
    employmentCode:String
    password:String
    constructor( id:number,firstName:string,lastName:string, email: String, mobileNumber:number,employmentCode:string,password:string)
    {
        this.id=id;
        this.firstName=firstName;
        this.lastName=lastName;
        this.email = email;
        this.mobileNumber = mobileNumber;
        this.employmentCode=employmentCode;
        this.password=password;
    }

    

    
}