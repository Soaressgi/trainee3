# Desafio RxJS | Sistema de Monitoramento Reativo

Este projeto implementa um pipeline reativo completo utilizando RxJS para monitorar fluxos de eventos de logística em tempo real, aplicando composição, filtragem, combinação de streams e tratamento de erros.

## 1. Como rodar o projeto

Siga os comandos abaixo no seu terminal para configurar e executar o monitoramento:

1. Instale as dependências do projeto:
```bash
npm install
```

2. Execute o script principal (o pipeline rodará por 30 segundos e exibirá os logs processados):
```bash
npx ts-node src/main.ts
```

## 2. Descrição dos Streams

* **`gps$`**: Emite a cada 1 segundo um objeto simulando a localização (latitude/longitude) e a velocidade atual de um entregador aleatório.
* **`pedidos$`**: Emite a cada 2 segundos o status de um pedido ('coletado', 'em_rota', etc.). Possui uma simulação de falha de rede (10% de chance) que é tratada internamente com `retry(3)` e `catchError` para não quebrar o fluxo.
* **`alertas$`**: Emite eventos aleatórios do sistema (como atrasos ou desvios de rota) em intervalos randômicos entre 3 e 8 segundos, variando a severidade.

## 3. Justificativa Técnica: Tarefa 3.1 (Painel do Entregador)

Para combinar os dados de `gps$` e `pedidos$`, optei por usar **`merge` + `scan`** em vez de operadores como `combineLatest` ou `withLatestFrom`. 

* **O motivo:** O `combineLatest` exige que todas as fontes emitissem pelo menos uma vez e acabaria misturando dados temporais de entregadores diferentes de forma imprevisível. Usando o `merge`, unifico os fluxos em uma linha do tempo única de eventos. O `scan` atua perfeitamente como um gerenciador de estado (semelhante a um reducer), mantendo um dicionário em memória que guarda e atualiza apenas os dados recebidos para o ID daquele entregador específico, garantindo uma visão consolidada e precisa.

## 4. Tentativa e Lógica: Tarefa 3.2 (Dashboard de Emergência)

O desafio era detectar um alerta de severidade 'alta' e uma velocidade superior a 60 km/h para o mesmo entregador num intervalo máximo de 5 segundos.

* **O que foi feito:** Mapeei os eventos filtrados (`alertasCriticos$` e `velocidadeSuspeita$`) adicionando um `timestamp` (Date.now()) a cada um. Unifiquei os dois via `merge` e usei o `scan` para rastrear o horário exato do último alerta e da última velocidade alta por entregador. Sempre que um novo evento chega, calculo a diferença absoluta de tempo (`Math.abs`). Se ambos os eventos existem e a diferença é `<= 5000ms`, a condição de emergência é satisfeita. Após a emissão, os *timers* daquele entregador são zerados no acumulador para evitar emissões duplicadas.

## 5. Dificuldades e Soluções

* **Dificuldade:** Ao subscrever os fluxos transformados (Tarefas 2 e 3) no arquivo principal, notei que os dados gerados (IDs e valores do `Math.random()`) diferiam entre os logs. Isso acontecia porque os Observables de origem (como o `timer` do GPS) estavam sendo recriados do zero para cada novo `subscribe`, gerando linhas do tempo e valores independentes.
* **Solução:** Apliquei o operador `shareReplay(1)` no final de cada stream base (`gps$`, `pedidos$`, `alertas$`). Isso transformou as fontes em *multicasts*, garantindo que todos os fluxos derivados consumissem a exata mesma emissão. Além disso, para evitar vazamentos de memória (memory leaks) e não perder pontos, criei um Subject `destroy$` e utilizei o operador `takeUntil` em todas as subscrições, encerrando o pipeline de forma limpa após 30 segundos.