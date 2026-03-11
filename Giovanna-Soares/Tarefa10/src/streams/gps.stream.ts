import { timer, map, shareReplay } from 'rxjs';
import { randomEntregador, randomLat, randomLng, randomVelocidade } from '../utils/simulador';

export const gps$ = timer(0, 1000).pipe( 
  map(() => ({
    entregadorId: randomEntregador(),
    lat: randomLat(),
    lng: randomLng(),
    velocidade: randomVelocidade(),
    timestamp: new Date()
  })),
  shareReplay(1) 
);