import { Injectable } from '@angular/core';
import { AnimationBuilder, AnimationMetadata, style, animate } from '@angular/animations';

@Injectable({
  providedIn: 'root'
})
export class AnimationService {
  constructor(private builder: AnimationBuilder) {}

  // Fade in animation
  fadeIn(duration: number = 300): AnimationMetadata[] {
    return [
      style({ opacity: 0 }),
      animate(`${duration}ms ease-in`, style({ opacity: 1 }))
    ];
  }

  // Fade out animation
  fadeOut(duration: number = 300): AnimationMetadata[] {
    return [
      style({ opacity: 1 }),
      animate(`${duration}ms ease-out`, style({ opacity: 0 }))
    ];
  }

  // Slide in from right
  slideInRight(duration: number = 300): AnimationMetadata[] {
    return [
      style({ transform: 'translateX(100%)', opacity: 0 }),
      animate(`${duration}ms ease-out`, style({ transform: 'translateX(0)', opacity: 1 }))
    ];
  }

  // Slide out to left
  slideOutLeft(duration: number = 300): AnimationMetadata[] {
    return [
      style({ transform: 'translateX(0)', opacity: 1 }),
      animate(`${duration}ms ease-in`, style({ transform: 'translateX(-100%)', opacity: 0 }))
    ];
  }

  // Scale up animation
  scaleUp(duration: number = 300): AnimationMetadata[] {
    return [
      style({ transform: 'scale(0.8)', opacity: 0 }),
      animate(`${duration}ms ease-out`, style({ transform: 'scale(1)', opacity: 1 }))
    ];
  }

  // Bounce animation
  bounce(duration: number = 500): AnimationMetadata[] {
    return [
      style({ transform: 'scale(0.3)', opacity: 0 }),
      animate(`${duration}ms cubic-bezier(0.17, 0.89, 0.32, 1.49)`, 
        style({ transform: 'scale(1)', opacity: 1 }))
    ];
  }
}
