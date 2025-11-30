import { Component, Signal } from '@angular/core';
import { IProduct, ICartItem } from '../product.model';
import { CartService } from '../cart.service';
import { ProductDetailsComponent } from "../product-details/product-details.component";

@Component({
  selector: 'bot-cart',
  imports: [ProductDetailsComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
  cartItems: Signal<ICartItem[]>;

  constructor(private cartService: CartService) {
    this.cartItems = this.cartService.cart;
  }

  removeFromCart(product: IProduct) {
    this.cartService.removeFromCart(product);
  }
}
