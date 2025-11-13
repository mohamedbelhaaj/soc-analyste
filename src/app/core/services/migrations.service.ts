import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Mitigation } from '@core/models/migrations.model';
import { environment } from '../../../environments/environment'

@Injectable({
  providedIn: 'root'
})
export class MigrationsService {
 private apiUrl = environment.apiUrl;
 private readonly api = 'http://127.0.0.1:8000/api/mitigations';

  constructor(private http: HttpClient) {}

  private headers(): HttpHeaders {
    const t = localStorage.getItem('access_token')?.trim();
    return new HttpHeaders().set('Authorization', `Bearer ${t}`);
  }

  /* List All Mitigations (Admin only) */
  list(): Observable<{ count: number; results: Mitigation[] }> {
    return this.http.get<{ count: number; results: Mitigation[] }>(`${this.api}/`, { headers: this.headers() });
  }

  /* Execute Mitigation Action */
  execute(id: string): Observable<{ success: boolean; message: string }> {
    return this.http.post<{ success: boolean; message: string }>(
      `${this.api}/${id}/execute/`,
      {},
      { headers: this.headers() }
    );
  }
}