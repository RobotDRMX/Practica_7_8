import { Injectable, signal, computed } from '@angular/core';

export type Season = 'primavera' | 'verano' | 'otono' | 'invierno';

export interface SeasonalOffer {
  title: string;
  description: string;
  discount: string;
  image: string;
}

export interface SeasonData {
  id: Season;
  label: string;
  icon: string;
  color: string;
  bgGradient: string;
  offers: SeasonalOffer[];
}

@Injectable({ providedIn: 'root' })
export class SeasonService {
  private readonly manualSeason = signal<Season | null>(null);

  private readonly currentDateSeason = computed<Season>(() => {
    const month = new Date().getMonth() + 1;
    if (month >= 3 && month <= 5) return 'primavera';
    if (month >= 6 && month <= 8) return 'verano';
    if (month >= 9 && month <= 11) return 'otono';
    return 'invierno';
  });

  readonly activeSeason = computed<Season>(() =>
    this.manualSeason() ?? this.currentDateSeason()
  );

  readonly seasonData = computed<SeasonData>(() => {
    const season = this.activeSeason();
    return this.seasonsData[season];
  });

  private readonly seasonsData: Record<Season, SeasonData> = {
    primavera: {
      id: 'primavera',
      label: 'Primavera',
      icon: '🌸',
      color: '#7CB342',
      bgGradient: 'linear-gradient(135deg, #FFF9C4 0%, #C8E6C9 50%, #A5D6A7 100%)',
      offers: [
        { title: 'Renovación Primaveral', description: 'Descuentos en jardinería y exteriores', discount: '30% OFF', image: '🌷' },
        { title: 'Colección Floral', description: 'Ropa ligera y colorida para la temporada', discount: '25% OFF', image: '🌻' },
        { title: 'Semana Verde', description: 'Productos orgánicos y ecológicos', discount: '20% OFF', image: '🌿' },
      ]
    },
    verano: {
      id: 'verano',
      label: 'Verano',
      icon: '☀️',
      color: '#FF8F00',
      bgGradient: 'linear-gradient(135deg, #FFE0B2 0%, #FFCC80 50%, #FFB74D 100%)',
      offers: [
        { title: 'Ofertas de Verano', description: 'Trajes de baño y ropa playera', discount: '40% OFF', image: '🏖️' },
        { title: 'Liquidación Solar', description: 'Protectores solares y accesorios de verano', discount: '35% OFF', image: '🕶️' },
        { title: 'Semana del Frescor', description: 'Bebidas y electrodomésticos para el calor', discount: '15% OFF', image: '🍹' },
      ]
    },
    otono: {
      id: 'otono',
      label: 'Otoño',
      icon: '🍂',
      color: '#E65100',
      bgGradient: 'linear-gradient(135deg, #FFCCBC 0%, #FFAB91 50%, #FF8A65 100%)',
      offers: [
        { title: 'Ofertas de Otoño', description: 'Ropa de abrigo y chamarras', discount: '30% OFF', image: '🧥' },
        { title: 'Cosecha de Descuentos', description: 'Alimentos de temporada y especias', discount: '20% OFF', image: '🎃' },
        { title: 'Ventas Nocturnas', description: 'Electrónicos y hogar', discount: '50% OFF', image: '🌙' },
      ]
    },
    invierno: {
      id: 'invierno',
      label: 'Invierno',
      icon: '❄️',
      color: '#42A5F5',
      bgGradient: 'linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 50%, #90CAF9 100%)',
      offers: [
        { title: 'Ofertas de Invierno', description: 'Abrigos, bufandas y guantes', discount: '50% OFF', image: '🧣' },
        { title: 'Navidad en Grande', description: 'Regalos y decoración navideña', discount: '30% OFF', image: '🎄' },
        { title: 'Liquidación de Enero', description: 'Todo con descuentos imperdibles', discount: '60% OFF', image: '🎉' },
      ]
    }
  };

  setSeason(season: Season | null): void {
    this.manualSeason.set(season);
  }

  getSeasonLabel(season: Season): string {
    return this.seasonsData[season].label;
  }
}
