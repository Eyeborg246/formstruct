import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { envrironment } from '../environment';
import { AuthToken } from '../models/auth-token.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private loginUrl = envrironment.apiUrl + '/login'; // Adjust base URL as needed
    private registerUrl = envrironment.apiUrl + '/users';

    constructor(private http: HttpClient) { }

    login(username: string, password: string): Observable<AuthToken> {
        const body = new HttpParams()
            .set('username', username)
            .set('password', password)
            .set('grant_type', 'password');
        return this.http.post<AuthToken>(this.loginUrl, body, {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        });
    }

    register(username: string, password: string): Observable<AuthToken> {
        return this.http.post<AuthToken>(this.registerUrl, {
            username: username,
            password: password
        }, {
            headers: {
                'Content-Type': 'application/json; charset=utf-8'
            }
        });
    }

    logout(): Observable<boolean> {
        localStorage.removeItem('access_token')
        return of(true);
    }
}
