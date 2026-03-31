import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://localhost:3000/tarefas';

  constructor(private http: HttpClient) { }

  listarTarefas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?t=${new Date().getTime()}`);
  }

  buscarPorId(id: number): Observable<any> {
   return this.http.get(`${this.apiUrl}/${id}`);
  }

  criarTarefa(tarefa: any): Observable<any> {
    return this.http.post(this.apiUrl, tarefa);
  }

  editarTarefa(id: number, tarefa: any): Observable<any> {
   return this.http.put(`${this.apiUrl}/${id}`, tarefa);
  }

  excluirTarefa(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}