import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup,Validators } from '@angular/forms';
import { countryArr } from 'src/app/const/countryarr';
import { stateArr } from 'src/app/const/statearr';

@Component({
  selector: 'app-reactive-form',
  templateUrl: './reactive-form.component.html',
  styleUrls: ['./reactive-form.component.scss']
})
export class ReactiveFormComponent implements OnInit {

  constructor() { }

countryArr: Array<string> =countryArr;
stateArr: Array<string> = stateArr;

  SignUpForm!: FormGroup;

showPassword: boolean = false;
showConfirmPassword : boolean = false;
PasswordPopup: boolean = false;

togglePassword(){
  this.showPassword = !this.showPassword
}

toggleConfirmPassword(){
  this.showConfirmPassword = !this.showConfirmPassword
}

  ngOnInit(): void {
    this.createform();
    this.isitAddress_same()
    this.HandelPermenantAdd()
  }

  //create form

  createform(){
    this.SignUpForm = new FormGroup({

      userName : new FormControl (null,[
        Validators.required,
        Validators.minLength(5),
        Validators.pattern(/^[a-zA-Z]+$/)
      ]),

      Email : new FormControl(null,[
        Validators.required,
        Validators.minLength(7),
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
      ]),

      EmpId: new FormControl(null,[
        Validators.required,
        Validators.pattern(/^[A-Z][0-9]{3}$/)
      ]),

      Gender : new FormControl(null, Validators.required),

      skills: new FormArray([
        new FormControl(null, Validators.required)
      ]),

      dependents : new FormArray([
        this.createDependent(),
      ]),

      Address : new FormGroup({
        current : new FormGroup({
          Country : new FormControl(null,Validators.required),
          State : new FormControl(null, Validators.required),
          City: new FormControl(null, Validators.required),
          Pincode : new FormControl(null, Validators.required)
        }),
        Permenant : new FormGroup({
          Country : new FormControl(null,Validators.required),
          State : new FormControl(null, Validators.required),
          City: new FormControl(null, Validators.required),
          Pincode : new FormControl(null, Validators.required)
        }),
        isAddress_same : new FormControl({value: false, disabled: true})
      }),

      Password : new FormControl(null,Validators.required),

      ConfirmPassword : new FormControl(null,Validators.required)
    });
  }

//for controls 
get control(){
  return this.SignUpForm.controls;
}

//for skills
get SkillsArr(): FormArray{
  return this.SignUpForm.get('skills') as FormArray
}

Addskills(){
  this.SkillsArr.push(
    new FormControl(null,Validators.required)
  )
}

RemoveSkills(index:number){
  this.SkillsArr.removeAt(index)
}

// For Dependents

createDependent(): FormGroup{
  return new FormGroup ({
    Name : new FormControl(null,Validators.required),
    RelationShip : new FormControl(null, Validators.required),
    Citizen : new FormControl(null, Validators.required),
    Istravelwith : new FormControl(null, Validators.required),
  });
}
get Dependents(): FormArray{
  return this.SignUpForm.get('dependents') as FormArray
}

Add_Dependents(){
  this.Dependents.push(this.createDependent())
}

Remove_Dependents(index:number){
  this.Dependents.removeAt(index)
}

//Address

isitAddress_same(){
  const current = this.SignUpForm.get('Address.current')
  const isAddress_same = this.SignUpForm.get('Address.isAddress_same')
  current?.valueChanges.subscribe(()=>{
    if(current.valid){
      isAddress_same?.enable();
    }else{
      isAddress_same?.setValue(false);
      isAddress_same?.disable()
    }
  })
}

HandelPermenantAdd(){
  const isAddress_same = this.SignUpForm.get('Address.isAddress_same')
  const currentAdd = this.SignUpForm.get('Address.current')
  const PermenantAdd = this.SignUpForm.get('Address.Permenant')
  isAddress_same?.valueChanges.subscribe(res=>{
    if(res){
      const val = currentAdd?.getRawValue()
      PermenantAdd?.patchValue(val)
      PermenantAdd?.disable();
    }else{
      PermenantAdd?.enable()
    }
  })
}


//password Validation
get isPasswordvalid(){
  return this.hasMinLength &&
  this.hasLowerCase && 
  this.hasUpperCase &&
  this.hasNumber &&
  this.hasSpecialChar;
}

  hasMinLength : boolean=false
  hasLowerCase : boolean = false 
  hasUpperCase : boolean = false
  hasNumber : boolean = false
  hasSpecialChar : boolean = false

checkPassword(eve:any){
  let Password = eve.target.value;
  this.hasMinLength = Password.length >= 8;
  this.hasUpperCase = /[A-Z]/.test(Password);
  this.hasLowerCase = /[a-z]/.test(Password);
  this.hasNumber = /[0-9]/.test(Password);
  this.hasSpecialChar = /[!@#$%^&*(),.?'':{}|<>]/.test(Password)

}

Onsubmit(){
  this.SignUpForm.reset()
}

}
