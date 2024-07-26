import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IProduct } from './interfaces/product.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl = `${environment.apiBaseUrl ?? window.location.origin}/products`; // URL base da API

  constructor(private readonly httpClient: HttpClient) {}

  // Método para criar um novo produto
  createProduct(product: Partial<IProduct>): Observable<IProduct> {
    return this.httpClient.post<IProduct>(`${this.apiUrl}`, product);
  }

  // Método para obter um produto pelo ID
  getProductById(id: number): Observable<IProduct> {
    return this.httpClient.get<IProduct>(`${this.apiUrl}/${id}`);
  }

  // Método para obter todos os produtos
  getAllProducts(): Observable<IProduct[]> {
    return this.httpClient.get<IProduct[]>(this.apiUrl);
  }

  // Método para atualizar um produto pelo ID
  updateProduct(id: number, product: Partial<IProduct>): Observable<IProduct> {
    return this.httpClient.put<IProduct>(`${this.apiUrl}/${id}`, product);
  }

  // Método para deletar um produto pelo ID
  deleteProduct(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Método para incrementar o saldo de um produto pelo ID
  incrementBalance(id: number, amount: number): Observable<IProduct> {
    return this.httpClient.patch<IProduct>(`${this.apiUrl}/${id}/increment`, {
      amount,
    });
  }

  // Método para decrementar o saldo de um produto pelo ID
  decrementBalance(id: number, amount: number): Observable<IProduct> {
    return this.httpClient.patch<IProduct>(`${this.apiUrl}/${id}/decrement`, {
      amount,
    });
  }
}
