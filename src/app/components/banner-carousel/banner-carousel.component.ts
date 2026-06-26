import { Component, OnInit, OnDestroy, signal, computed } from '@angular/core';
import { NgFor } from '@angular/common';
import { SeasonService, SeasonalOffer } from '../../services/season.service';

@Component({
  selector: 'app-banner-carousel',
  standalone: true,
  imports: [NgFor],
  templateUrl: './banner-carousel.component.html',
  styleUrls: ['./banner-carousel.component.scss']
})
export class BannerCarouselComponent implements OnInit, OnDestroy {
  readonly currentIndex = signal(0);
  private autoSlideInterval: ReturnType<typeof setInterval> | null = null;

  readonly offers = computed<SeasonalOffer[]>(() =>
    this.seasonService.seasonData().offers
  );

  readonly currentOffer = computed<SeasonalOffer>(() => {
    const items = this.offers();
    return items[this.currentIndex()] ?? items[0];
  });

  constructor(readonly seasonService: SeasonService) {}

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  private startAutoSlide(): void {
    this.autoSlideInterval = setInterval(() => this.next(), 4000);
  }

  private stopAutoSlide(): void {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
      this.autoSlideInterval = null;
    }
  }

  goTo(index: number): void {
    this.currentIndex.set(index);
    this.resetAutoSlide();
  }

  next(): void {
    const items = this.offers();
    this.currentIndex.update(i => (i + 1) % items.length);
  }

  prev(): void {
    const items = this.offers();
    this.currentIndex.update(i => (i - 1 + items.length) % items.length);
  }

  onPointerEnter(): void {
    this.stopAutoSlide();
  }

  onPointerLeave(): void {
    this.startAutoSlide();
  }

  private resetAutoSlide(): void {
    this.stopAutoSlide();
    this.startAutoSlide();
  }
}
