import { timer, mergeMap, throwError, of, retry, catchError, shareReplay, defer } from 'rxjs';
import { randomEntregador, randomStatus } from '../utils/simulador';

export const pedidos$ = timer(0, 2000).pipe(
  mergeMap((i) => {
    return defer(() => {
      if (Math.random() < 0.1) {
        return throwError(() => new Error('Falha na comunicação com o servidor'));
      }
      return of({
        pedidoId: `PED-${i}`,
        status: randomStatus(),
        entregadorId: randomEntregador(),
        timestamp: new Date()
      });
    }).pipe(
      retry(3),
      catchError(err => of({ status: 'erro', mensagem: err.message })) 
    );
  }),
  shareReplay(1)
);