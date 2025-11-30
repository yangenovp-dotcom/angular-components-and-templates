import { Component, signal, input, output, computed } from '@angular/core';
import { IProduct } from '../product.model';
import { CommonModule } from '@angular/common';
import { CategoryToPartTypePipe } from '../category-to-part-type-pipe';
import { SliderComponent } from "../slider/slider.component";
import { InventoryService } from '../inventory.service';

@Component({
  selector: 'bot-product-details',
  imports: [CommonModule, CategoryToPartTypePipe, SliderComponent],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {
  product = input.required<IProduct, IProduct>({transform: this.normalizeDiscount});
  quantity = input<number>(1);
  mode = input<'shop' | 'cart'>('shop');
  addToCart = output<IProduct>();
  removeFromCart = output<IProduct>();

  favourite = signal(3);
  availableInventory = computed(() => this.inventoryService.getInventory(this.product().id));

  inventoryMap = {
    '=0': 'Out of stock',
    '=1': 'Only one left!',
    '=2': 'Few left!',
    '=3': 'Few left!',
    '=4': 'Few left!',
    'other': 'Get yours today!'
  };
  normalizeDiscount(product: IProduct): IProduct {
    if( product.discount < 1 ) {
      return product;
    } else {
      return {...product, discount: product.discount / 100};
    }
  }

  constructor(private inventoryService: InventoryService) {}
  
  getImageUrl(product: IProduct) {
    return '/images/robot-parts/' + product.imageName;
  }

  getPriceClasses() {
    return { strikethrough: this.product().discount > 0 }
  }

  add(){
    this.addToCart.emit(this.product());
  }

  remove(){
    this.removeFromCart.emit(this.product());
  }

  handleSliderValueChange(value: number) {
    console.log('Slider value changed to:', value);
  }
}
