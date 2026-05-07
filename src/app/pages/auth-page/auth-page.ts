import { Component } from '@angular/core';
import {
    FormControl,
    FormGroup,
    ReactiveFormsModule,
    Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';

@Component({
    selector: 'app-auth-page',
    standalone: true,
    imports: [ReactiveFormsModule, RouterLink],
    templateUrl: './auth-page.html',
    styleUrl: './auth-page.css'
})
export class AuthPage {
    loginSubmitted = false;
    registerSubmitted = false;

    loginError = '';
    registerMessage = '';
    registerSuccess = false;

    loginForm = new FormGroup({
        email: new FormControl('', [
            Validators.required,
            Validators.email
        ]),
        password: new FormControl('', [
            Validators.required,
            Validators.minLength(8)
        ])
    });

    registerForm = new FormGroup({
        username: new FormControl('', [
            Validators.required,
            Validators.minLength(3)
        ]),
        name: new FormControl('', [
            Validators.required,
            Validators.minLength(3)
        ]),
        email: new FormControl('', [
            Validators.required,
            Validators.email
        ]),
        phone: new FormControl('', [
            Validators.required,
            Validators.pattern('^[0-9]{11}$')
        ]),
        password: new FormControl('', [
            Validators.required,
            Validators.minLength(8)
        ])
    });

    constructor(
        private authService: AuthService,
        private router: Router
    ) { }

    get loginEmail() {
        return this.loginForm.get('email');
    }

    get loginPassword() {
        return this.loginForm.get('password');
    }

    get registerUsername() {
        return this.registerForm.get('username');
    }

    get registerName() {
        return this.registerForm.get('name');
    }

    get registerEmail() {
        return this.registerForm.get('email');
    }

    get registerPhone() {
        return this.registerForm.get('phone');
    }

    get registerPassword() {
        return this.registerForm.get('password');
    }

    onLogin(): void {
        this.loginSubmitted = true;
        this.loginError = '';

        if (this.loginForm.invalid) {
            this.loginForm.markAllAsTouched();
            return;
        }

        const formValue = this.loginForm.value;

        this.authService.login({
            email: formValue.email!,
            password: formValue.password!
        }).subscribe({
            next: (response) => {
                const user = response.data?.user;
                if (user?.role === 'ADMIN') {
                    this.router.navigate(['/admin'], { replaceUrl: true });
                } else {
                    this.router.navigate(['/'], { replaceUrl: true });
                }
            },
            error: (error) => {
                this.loginError = error.error?.message || 'Invalid email or password.';
            }
        });
    }

    onRegister(): void {
        this.registerSubmitted = true;
        this.registerMessage = '';
        this.registerSuccess = false;

        if (this.registerForm.invalid) {
            this.registerForm.markAllAsTouched();
            return;
        }

        const formValue = this.registerForm.value;

        this.authService.register({
            username: formValue.username!,
            name: formValue.name!,
            email: formValue.email!,
            phone: formValue.phone!,
            password: formValue.password!
        }).subscribe({
            next: (response) => {
                console.log(response);

                this.registerSuccess = true;
                this.registerMessage = response.message || 'Account created successfully.';

                this.router.navigate(['/admin']);
            },
            error: (error) => {
                console.log(error);

                this.registerSuccess = false;
                this.registerMessage = error.error?.message || 'Registration failed.';
            }
        });
    }
}