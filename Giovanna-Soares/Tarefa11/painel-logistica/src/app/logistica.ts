import { Injectable } from '@angular/core';
import { Observable, Subject, timer, merge, defer, throwError, of } from 'rxjs';
import { map, scan, filter, shareReplay, retry, catchError, repeat } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class LogisticaService {
  private entregadores = ['ENT-001', 'ENT-002', 'ENT-003'];
  
  // O funil para os dados do formulário
  pedidoManual$ = new Subject<any>();

  // Esteira 1: GPS
  gps$ = timer(0, 1500).pipe(
    map(() => ({
      entregadorId: this.entregadores[Math.floor(Math.random() * this.entregadores.length)],
      lat: (Math.random() * 180) - 90,
      lng: (Math.random() * 360) - 180,
      velocidade: Math.floor(Math.random() * 81),
      timestamp: new Date()
    })),
    shareReplay(1)
  );

  // Esteira 2: Pedidos
  private pedidosAutomaticos$ = timer(0, 3000).pipe(
    map(i => ({
      pedidoId: `AUTO-${i}`,
      status: 'coletado',
      entregadorId: this.entregadores[Math.floor(Math.random() * this.entregadores.length)],
      timestamp: new Date()
    }))
  );

  // Mistura a esteira automática com os envios do form
  pedidos$ = merge(this.pedidosAutomaticos$, this.pedidoManual$).pipe(
    shareReplay(1)
  );

  // Esteira 3: Alertas
  alertas$ = defer(() => timer(Math.floor(Math.random() * 5000) + 3000)).pipe(
    map(() => ({
      tipo: 'atraso',
      entregadorId: this.entregadores[Math.floor(Math.random() * this.entregadores.length)],
      severidade: ['baixa', 'media', 'alta'][Math.floor(Math.random() * 3)]
    })),
    repeat(),
    shareReplay(1)
  );

  // Painel Consolidado
  painelEntregador$ = merge(
    this.gps$.pipe(map(g => ({ tipo: 'gps', dado: g }))),
    this.pedidos$.pipe(map(p => ({ tipo: 'pedido', dado: p })))
  ).pipe(
    scan((estado: any, acao: any) => {
      const id = acao.dado.entregadorId;
      if (!estado.dict[id]) estado.dict[id] = { id };
      
      if (acao.tipo === 'gps') {
        estado.dict[id].velocidade = acao.dado.velocidade;
      } else {
        estado.dict[id].ultimoStatus = acao.dado.status;
        estado.dict[id].pedidoRecente = acao.dado.pedidoId;
      }
      estado.lista = Object.values(estado.dict);
      return estado;
    }, { dict: {}, lista: [] }),
    map(estado => estado.lista)
  );
}