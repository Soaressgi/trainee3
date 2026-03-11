import { filter, scan, map, merge, Subject, takeUntil } from 'rxjs';
import { gps$ } from './streams/gps.stream';
import { pedidos$ } from './streams/pedidos.stream';
import { alertas$ } from './streams/alertas.stream';
import { logComTimestamp } from './operadores/custom.operadores';

const velocidadeSuspeita$ = gps$.pipe(
  filter(gps => gps.velocidade > 60)
);

const statusCount$ = pedidos$.pipe(
  filter(p => p.status !== 'erro'), 
  scan((acc: Record<string, number>, curr) => {
    acc[curr.status as string] = (acc[curr.status as string] || 0) + 1;
    return acc;
  }, {})
);

const alertasCriticos$ = alertas$.pipe(
  filter(a => a.severidade === 'alta' || a.severidade === 'media')
);

const gpsEnriquecido$ = gps$.pipe(
  map(gps => ({ ...gps, regiao: gps.lat > 0 ? 'Norte' : 'Sul' }))
);


const gpsMapeado$ = gps$.pipe(map(g => ({ tipo: 'gps' as const, dado: g as any })));
const pedidosMapeado$ = pedidos$.pipe(
  filter(p => p.status !== 'erro'), 
  map(p => ({ tipo: 'pedido' as const, dado: p as any }))
);

const painelEntregador$ = merge(gpsMapeado$, pedidosMapeado$).pipe(
  scan((estado, acao) => {
    const id = acao.dado.entregadorId as string;
    if (!id) return estado; 
    
    if (!estado.dict[id]) estado.dict[id] = { entregadorId: id };
    
    if (acao.tipo === 'gps') {
      estado.dict[id].ultimaLocalizacao = { lat: acao.dado.lat, lng: acao.dado.lng, velocidade: acao.dado.velocidade };
    } else {
      estado.dict[id].ultimoStatus = acao.dado.status;
    }
    estado.dict[id].ultimaAtualizacao = new Date();
    estado.ultimoAlterado = id;
    
    return estado;
  }, { dict: {} as Record<string, any>, ultimoAlterado: '' }),
  filter(estado => estado.ultimoAlterado !== ''), 
  map(estado => estado.dict[estado.ultimoAlterado])
);

const alertasAltaMapeado$ = alertasCriticos$.pipe(
  filter(a => a.severidade === 'alta'),
  map(a => ({ tipo: 'alerta', id: a.entregadorId as string, timestamp: Date.now() }))
);

const velSuspeitaMapeado$ = velocidadeSuspeita$.pipe(
  map(v => ({ tipo: 'velocidade', id: v.entregadorId as string, timestamp: Date.now() }))
);

const emergencia$ = merge(alertasAltaMapeado$, velSuspeitaMapeado$).pipe(
  scan((estado, evento) => {
    const id = evento.id;
    if (!id) return estado; 

    if (!estado.timers[id]) estado.timers[id] = { alerta: 0, vel: 0 };

    if (evento.tipo === 'alerta') estado.timers[id].alerta = evento.timestamp;
    if (evento.tipo === 'velocidade') estado.timers[id].vel = evento.timestamp;

    const diff = Math.abs(estado.timers[id].alerta - estado.timers[id].vel);
    estado.temEmergencia = false;

    if (estado.timers[id].alerta > 0 && estado.timers[id].vel > 0 && diff <= 5000) {
      estado.temEmergencia = true;
      estado.dadoEmergencia = { entregadorId: id, motivo: 'Alerta Alta + Vel > 60', diferencaMs: diff };
      estado.timers[id] = { alerta: 0, vel: 0 }; 
    }
    return estado;
  }, { timers: {} as Record<string, any>, temEmergencia: false, dadoEmergencia: null as any }),
  filter(estado => estado.temEmergencia),
  map(estado => estado.dadoEmergencia)
);

const destroy$ = new Subject<void>();
let stats = { gps: 0, pedidos: 0, alertas: 0 };

gps$.pipe(takeUntil(destroy$)).subscribe(() => stats.gps++);
pedidos$.pipe(takeUntil(destroy$)).subscribe(() => stats.pedidos++);
alertas$.pipe(takeUntil(destroy$)).subscribe(() => stats.alertas++);

gpsEnriquecido$.pipe(takeUntil(destroy$)).subscribe(); 

painelEntregador$.pipe(logComTimestamp('Painel Entregador'), takeUntil(destroy$)).subscribe();
statusCount$.pipe(logComTimestamp('Contagem de Status'), takeUntil(destroy$)).subscribe();
emergencia$.pipe(logComTimestamp('🚨 EMERGÊNCIA DETECTADA 🚨'), takeUntil(destroy$)).subscribe();

setTimeout(() => {
  destroy$.next();
  destroy$.complete();
  console.log('\n=========================================');
  console.log('--- Resumo de Execução (30 segundos) ---');
  console.log(`Eventos Processados:`);
  console.log(`GPS: ${stats.gps} | Pedidos: ${stats.pedidos} | Alertas: ${stats.alertas}`);
  console.log('Monitoramento encerrado com sucesso.');
  console.log('=========================================');
}, 30000);