import { Component, OnInit, effect } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SpinnerComponent } from '../../components/spinner/spinner';
import { ValidationService } from '../../../infrastructure/services/validation.service';
import { LoginUseCase } from '../../../domain/use-cases/auth.use-cases';
import { AddNotificationUseCase } from '../../../domain/use-cases/notification.use-cases';
import { Credentials } from '../../../domain/entities/credentials.entity';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    SpinnerComponent

  ],
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {
  form!: FormGroup;
  passwordVisible = false;
  constructor(
    private fb: FormBuilder,
    private validation: ValidationService,
    private router: Router,
    private addNotificationUseCase: AddNotificationUseCase,
    public loginUseCase: LoginUseCase,
  ) {
    this.form = this.fb.group({
      usuario: ['', Validators.required],
      password: ['', Validators.required]
    });


    effect(() => {
      if (this.loginUseCase.user()) {
        this.router.navigate(['/dashboard']);
      }
    });

  }

  ngOnInit(): void {

  }
  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }




  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const credentials = new Credentials(
      this.form.value.usuario,
      this.form.value.password
    );

 
      await this.loginUseCase.execute(credentials);
      // El effect en el constructor se encargará de redirigir al dashboard
 
  }


  invalid(name: string): boolean {
    return this.validation.invalid(this.form.get(name));
  }
}
