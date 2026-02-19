import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs/internal/Observable";
import { map } from "rxjs/operators";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

@Injectable({
  providedIn: "root",
})
export class ProductsService {
  private apiUrl = "https://fakestoreapi.com/products";
  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map((products) =>
        products.map((p) => ({
          id: p.id.toString(),
          name: p.title,
          description: p.description,
          price: p.price,
          imageUrl: p.image,
        })),
      ),
    );
  }

  getProductById(id: string): Observable<Product> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map((p) => ({
        id: p.id.toString(),
        name: p.title,
        description: p.description,
        price: p.price,
        imageUrl: p.image,
      })),
    );
  }
}
