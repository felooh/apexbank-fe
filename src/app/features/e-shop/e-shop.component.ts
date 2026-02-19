import { Component, OnInit } from "@angular/core"; // ← no inject
import { Product, ProductsService } from "src/app/core/services/products.service";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-e-shop",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./e-shop.component.html",
  styleUrl: "./e-shop.component.css",
})
export class EShopComponent implements OnInit {
  products: Product[] = [];

  constructor(private productsService: ProductsService) {}

  ngOnInit() {
    this.productsService.getProducts().subscribe({
      next: (data) => { this.products = data; },
      error: (err) => { console.error("Failed to load products", err); },
    });
  }
}