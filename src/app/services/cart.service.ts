import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private baseUrl = 'https://api.everrest.educata.dev/shop/cart';

  private cartUpdated = new BehaviorSubject<boolean>(false);
  cartUpdated$ = this.cartUpdated.asObservable();

  constructor(private http: HttpClient) {}


  private getToken(): string | null {
    return localStorage.getItem('token');
  }

  private authHeaders() {
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${this.getToken()}`,
        'Content-Type': 'application/json',
      }),
    };
  }


  addToCart(productId: string, quantity: number = 1) {
    return this.http.post(`${this.baseUrl}/product`, { id: productId, quantity }, this.authHeaders());
  }

  updateCartItem(productId: string, quantity: number) {
    return this.http.patch(`${this.baseUrl}/product`, { id: productId, quantity }, this.authHeaders());
  }

  removeCartItem(productId: string) {
    return this.http.request('delete', `${this.baseUrl}/product`, { 
      headers: new HttpHeaders({ Authorization: `Bearer ${this.getToken()}`, 'Content-Type': 'application/json' }),
      body: { id: productId }
    });
  }


  getCart(): Observable<any> {
    return this.http.get(this.baseUrl, this.authHeaders());
  }


  notifyCartUpdate() {
    this.cartUpdated.next(true);
  }

  checkout(): Observable<any> {
  return this.http.post(`${this.baseUrl}/checkout`, {}, this.authHeaders());
  }
}
