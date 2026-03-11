export const ENTREGADORES = ['ENT-001', 'ENT-002', 'ENT-003'];
export const STATUS_PEDIDO = ['coletado', 'em_rota', 'entregue', 'falhou'] as const;
export const TIPOS_ALERTA = ['atraso', 'veiculo_parado', 'rota_desviada'] as const;
export const SEVERIDADES = ['baixa', 'media', 'alta'] as const;

export const randomEntregador = () => ENTREGADORES[Math.floor(Math.random() * ENTREGADORES.length)];
export const randomLat = () => (Math.random() * 180) - 90;
export const randomLng = () => (Math.random() * 360) - 180;
export const randomVelocidade = () => Math.floor(Math.random() * 81); // 0 a 80 [cite: 51]
export const randomStatus = () => STATUS_PEDIDO[Math.floor(Math.random() * STATUS_PEDIDO.length)];
export const randomTipoAlerta = () => TIPOS_ALERTA[Math.floor(Math.random() * TIPOS_ALERTA.length)];
export const randomSeveridade = () => SEVERIDADES[Math.floor(Math.random() * SEVERIDADES.length)];