
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { FSForm } from "../models/fs-model.model";
import { envrironment } from '../environment';

@Injectable({ providedIn: 'root' })
export class FSModelService {
    private apiUrl = envrironment.apiUrl + '/forms'; // Adjust base URL as needed

    constructor(private http: HttpClient) { }

    private getAuthHeaders(): HttpHeaders {
        let token = localStorage.getItem('access_token');
        if (token) {
            const auth = JSON.parse(token);
            token = auth.access_token;
        }
        return new HttpHeaders({
            'Authorization': token ? `Bearer ${token}` : ''
        });
    }

    getSavedModels(): Observable<FSForm[]> {
        return this.http.get<any[]>(this.apiUrl, { headers: this.getAuthHeaders() })
            .pipe(
                map(forms => forms.map(f => new FSForm(f)))
            );
    }

    getModelById(id: string): Observable<FSForm> {
        return this.http.get<any>(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() })
            .pipe(
                map(f => new FSForm(f))
            );
    }

    createNewForm(form: FSForm) {
        return this.http.post<any>(this.apiUrl, form, {
            headers: this.getAuthHeaders()
        }).pipe(
            map(f => new FSForm(f))
        );
    }

    updateForm(form: FSForm) {
        return this.http.put<any>(this.apiUrl, form, {
            headers: this.getAuthHeaders()
        }).pipe(
            map(f => new FSForm(f))
        );
    }
}