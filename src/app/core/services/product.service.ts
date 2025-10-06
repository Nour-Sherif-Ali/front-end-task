import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Product, ProductState } from '../models/product.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productState$ = new BehaviorSubject<ProductState>({
    products: [],
    selectedProduct: null,
    isLoading: false,
    error: null
  });

  public readonly state$ = this.productState$.asObservable();

  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<Product[]> {
    this.setLoading(true);

    return this.http.get<Product[]>(`${environment.apiBaseUrl}/api/Products`).pipe(
      tap(products => {
        this.productState$.next({
          ...this.productState$.value,
          products,
          isLoading: false,
          error: null
        });
      }),
      catchError(error => {
        this.setError(error.message || 'Failed to load products');
        return throwError(() => error);
      })
    );
  }

  getProductById(id: number): Observable<Product> {
    this.setLoading(true);

    return this.http.get<Product>(`${environment.apiBaseUrl}/api/Products/${id}`).pipe(
      tap(product => {
        this.productState$.next({
          ...this.productState$.value,
          selectedProduct: product,
          isLoading: false,
          error: null
        });
      }),
      catchError(error => {
        this.setError(error.message || 'Failed to load product');
        return throwError(() => error);
      })
    );
  }

  private setLoading(isLoading: boolean): void {
    this.productState$.next({
      ...this.productState$.value,
      isLoading
    });
  }

  private setError(error: string): void {
    this.productState$.next({
      ...this.productState$.value,
      isLoading: false,
      error
    });
  }
}
