import { Injectable, signal } from '@angular/core';
import { IProduct, ICartItem } from './product.model';
import { InventoryService } from './inventory.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cart = signal<ICartItem[]>([]);


  constructor(private inventoryService: InventoryService) { }

  addToCart(product: IProduct) {
    this.cart.update(cart => {
      const existingItem = cart.find(item => item.product.id === product.id);
      if (existingItem) {
        return cart.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...cart, { product, quantity: 1 }];
      }
    });
    this.inventoryService.decrementInventory(product.id);
  }

  removeFromCart(product: IProduct) {
    this.cart.update(cart => {
      const existingItem = cart.find(item => item.product.id === product.id);
      if (existingItem && existingItem.quantity > 1) {
        return cart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      } else {
        return cart.filter(item => item.product.id !== product.id);
      }
    });
    this.inventoryService.incrementInventory(product.id);
  }
}
