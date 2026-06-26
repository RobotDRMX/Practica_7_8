import { Component, HostBinding } from '@angular/core';
import { MenuComponent } from './components/menu/menu.component';
import { BannerCarouselComponent } from './components/banner-carousel/banner-carousel.component';
import { SeasonService } from './services/season.service';

interface Product {
  name: string;
  price: string;
  emoji: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MenuComponent, BannerCarouselComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  @HostBinding('style.background')
  get bgGradient() {
    return this.seasonService.seasonData().bgGradient;
  }

  @HostBinding('style.transition')
  readonly bgTransition = 'background 0.6s ease';

  readonly dummyProducts: Product[] = [
    { name: 'Camiseta Premium', price: '$29.990', emoji: '👕' },
    { name: 'Auriculares Bluetooth', price: '$49.990', emoji: '🎧' },
    { name: 'Mochila Urbana', price: '$39.990', emoji: '🎒' },
    { name: 'Reloj Deportivo', price: '$89.990', emoji: '⌚' },
    { name: 'Zapatillas Running', price: '$59.990', emoji: '👟' },
    { name: 'Lámpara LED', price: '$24.990', emoji: '💡' },
  ];

  constructor(readonly seasonService: SeasonService) {}
}
