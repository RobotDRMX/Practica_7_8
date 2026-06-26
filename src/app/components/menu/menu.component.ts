import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { SeasonService, Season } from '../../services/season.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [NgFor],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent {
  dropdownState: Record<string, boolean> = {
    categorias: false,
    temporadas: false
  };

  readonly seasons: { id: Season; label: string; icon: string }[] = [
    { id: 'primavera', label: 'Primavera', icon: '🌸' },
    { id: 'verano', label: 'Verano', icon: '☀️' },
    { id: 'otono', label: 'Otoño', icon: '🍂' },
    { id: 'invierno', label: 'Invierno', icon: '❄️' },
  ];

  readonly categories = [
    { name: 'Ropa', icon: '👕' },
    { name: 'Electrónicos', icon: '📱' },
    { name: 'Hogar', icon: '🏠' },
    { name: 'Deportes', icon: '⚽' },
  ];

  constructor(readonly seasonService: SeasonService) {}

  onPointerEnter(key: string): void {
    this.dropdownState[key] = true;
  }

  onPointerLeave(key: string): void {
    this.dropdownState[key] = false;
  }

  selectSeason(season: Season | null): void {
    this.seasonService.setSeason(season);
    this.dropdownState['temporadas'] = false;
  }
}
