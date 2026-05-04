import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

interface loginData {
  email : string;
  password : string;
}

@Component({
  selector: 'app-forms-ex',
  imports: [FormField],
  templateUrl: './forms-ex.html',
  styleUrl: './forms-ex.css',
})
export class FormsEx {

  loginModel = signal<loginData>({
    email : '',
    password : ''
  });

  loginForm = form(this.loginModel);

}
