import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  cart: any = null;
  loading = false;
  error: string | null = null;

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit(): void {
    this.loadCart();
    this.cartService.cartUpdated$.subscribe(() => this.loadCart());
    this.cart = {
    products: [
      {
        productId: '1',
        title: 'Product 1',
        quantity: 2,
        pricePerQuantity: 25,
        thumbnail: 'https://via.placeholder.com/60',
      },
      {
        productId: '2',
        title: 'Product 2',
        quantity: 1,
        pricePerQuantity: 40,
        thumbnail: 'https://via.placeholder.com/60',
      },
    ],
    total: {
      products: 2,
      quantity: 3,
      price: { current: 90 },
    },
  };
  }

  loadCart() {
    this.loading = true;
    this.error = null;
    this.cartService.getCart().subscribe({
      next: (res) => {
        this.cart = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'კალათაში დამატება ვერ მოხერხდა';
        this.loading = false;
      }
    });
  }
  increaseQuantity(product: any) {
  const newQty = product.quantity + 1;
  this.cartService.updateCartItem(product.productId, newQty).subscribe({
    next: () => this.cartService.notifyCartUpdate(),
    error: (err) => console.error(err),
  });
}

decreaseQuantity(product: any) {
  if (product.quantity <= 1) return; // მინიმუმ 1
  const newQty = product.quantity - 1;
  this.cartService.updateCartItem(product.productId, newQty).subscribe({
    next: () => this.cartService.notifyCartUpdate(),
    error: (err) => console.error(err),
  });
}
checkoutCart() {
  const token = localStorage.getItem('token');
  if (!token) {
    alert('გთხოვთ, შეხვიდეთ სისტემაში');
    this.router.navigate(['/login']);
    return;
  }

  this.cartService.checkout().subscribe({
    next: (res) => {
      alert('გადახდა განხორციელდა წარმატებით!');
      // კალათის გასუფთავება ადგილობრივად
      this.cart = { products: [], total: { price: { current: 0 }, quantity: 0, products: 0 } };
      this.cartService.notifyCartUpdate();
    },
    error: (err) => { 
      console.error('Checkout error', err);
      alert('გადახდა ვერ განხორციელდა');
    }
  });
}
getTotalPrice(): number {
  if (!this.cart || !this.cart.products) return 0;
  return this.cart.products.reduce((sum: number, p: any) => sum + p.quantity * p.pricePerQuantity, 0);
}

}
