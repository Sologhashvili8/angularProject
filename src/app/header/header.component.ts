import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../services/cart.service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.services';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit {
  isLoggedIn = false;
  userAvatar: string | null = null;
  cartCount: number = 0;

  constructor(
    private router: Router, 
    private cartService: CartService,
    private authService: AuthService,   // ✅ small 'a'
  ) {}

  ngOnInit(): void {
    // reactive login status
    this.authService.isLoggedIn$.subscribe(status => {
      this.isLoggedIn = status;
    });

    this.loadCartCount();
    this.cartService.cartUpdated$.subscribe(() => this.loadCartCount());
  }

  loadCartCount() {
    this.cartService.getCart().subscribe({
      next: (res) => { this.cartCount = res?.total?.quantity || 0; },
      error: () => { this.cartCount = 0; }
    });
  }

  goHome() { this.router.navigate(['/home']); }
  login() { this.router.navigate(['/login']); }
  goToRegister() { this.router.navigate(['/register']); }
  goToProfile() { this.router.navigate(['/profile']); }
  goToCart() { this.router.navigate(['/cart']); }

  logout() { this.authService.logout(); }

  setUserAvatar(url: string) { this.userAvatar = url; }
}
