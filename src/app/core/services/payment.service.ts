import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class PaymentService {
    private apiUrl = 'http://localhost:3000/api/payments';

    constructor(private http: HttpClient) { }

    createCheckoutSession(payload: any) {
        return this.http.post(`${this.apiUrl}/create-checkout-session`, payload);
    }

    verifySession(sessionId: string) {
        return this.http.get(`${this.apiUrl}/verify-session/${sessionId}`);
    }
}