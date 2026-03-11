import { defer, timer, map, repeat, shareReplay } from 'rxjs';
import { randomEntregador, randomTipoAlerta, randomSeveridade } from '../utils/simulador';


export const alertas$ = defer(() => timer(Math.floor(Math.random() * 5000) + 3000)).pipe(
  map(() => ({
    tipo: randomTipoAlerta(),
    entregadorId: randomEntregador(),
    mensagem: 'Alerta crítico detectado na rota',
    severidade: randomSeveridade()
  })),
  repeat(), 
  shareReplay(1)
);