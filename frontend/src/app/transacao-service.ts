// Serviço que conversa com a API REST (Node.js + MongoDB).
// Cada método usa um verbo HTTP: GET lista, POST cria e DELETE exclui.
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transacao } from './transacao-interface';

@Injectable({
  providedIn: 'root',
})
export class TransacaoService {
  // Endereço da API (backend Node.js)
  private api = 'http://localhost:3000/transacoes';

  constructor(private http: HttpClient) {}

  // GET: busca todas as transações
  listar(): Observable<Transacao[]> {
    return this.http.get<Transacao[]>(this.api);
  }

  // POST: cadastra uma transação nova
  criar(transacao: Transacao): Observable<Transacao> {
    return this.http.post<Transacao>(this.api, transacao);
  }

  // DELETE: exclui a transação pelo id
  excluir(id: string): Observable<{ ok: boolean }> {
    return this.http.delete<{ ok: boolean }>(`${this.api}/${id}`);
  }
}
