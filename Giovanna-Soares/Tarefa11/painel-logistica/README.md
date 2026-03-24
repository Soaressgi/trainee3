# 📦 Painel de Logística VIP | Angular + RxJS

Este projeto é um painel de logística reativo desenvolvido em **Angular**. Ele integra a simplicidade dos **Template-Driven Forms** com o poder de processamento assíncrono do **RxJS** e a renderização otimizada dos **Angular Signals**.

## 🚀 Como rodar o projeto

1. Certifique-se de ter o Node.js e o Angular CLI instalados.
2. Clone o repositório e instale as dependências rodando no terminal: npm install
3. Inicie o servidor de desenvolvimento rodando: npm start
4. Acesse no navegador: http://localhost:4200

## 🎯 Funcionalidades e Requisitos Atendidos

O projeto implementa um **Template-Driven Form** complexo, contendo mais de 10 inputs variados para explorar ao máximo o Two-Way Data Binding ([(ngModel)]) e as validações nativas do Angular.

Inputs utilizados:
1. text (Nome com minlength)
2. email (Contato com validação email)
3. tel (Telefone com validação via pattern Regex)
4. date (Data Limite)
5. select (Tipo de Carga)
6. select (Atribuição de Entregador)
7. password (Senha de Liberação)
8. radio (Prioridade de Entrega dinamicamente gerada)
9. textarea (Instruções Especiais)
10. checkbox (Seguro Adicional)
11. checkbox (Aceite de Termos com validação required)

O formulário controla seu estado (valid, invalid, touched) para exibir feedbacks visuais dinâmicos e desabilitar o botão de submissão até que todos os requisitos sejam cumpridos.

## 🧠 Diferenciais Técnicos (Arquitetura Sênior)

Para elevar a arquitetura da aplicação, implementei padrões modernos do Angular (v16+):

### 1. Auto-Save Reativo (Rascunho)
Utilizei o @ViewChild para capturar a referência do formulário no TypeScript e acessar seu fluxo reativo interno (valueChanges). Com o operador debounceTime(1000) do RxJS, o sistema observa a digitação do usuário e salva automaticamente um rascunho no localStorage após 1 segundo de inatividade, recuperando os dados caso a página seja recarregada.

### 2. Injeção Manual na Esteira RxJS
O painel lateral (Radar em Tempo Real) é alimentado por um simulador assíncrono feito puramente com RxJS (timer, map, scan, merge). Quando o formulário é enviado com sucesso, os dados não são apenas logados, mas injetados através de um Subject diretamente na esteira reativa do sistema, atualizando o dashboard em tempo real concorrentemente com os eventos automáticos.

### 3. Interoperação: RxJS + Angular Signals
Aposentei o uso do tradicional pipe "async" no template HTML. Utilizamos a função toSignal (do pacote @angular/core/rxjs-interop) para converter o fluxo contínuo do RxJS diretamente em um Signal. Isso garante que o Angular gerencie a detecção de mudanças (Change Detection) de forma granular e ultra otimizada (preparando o terreno para aplicações Zone-less).

### 4. Prevenção Nativa de Memory Leaks
Em vez de utilizar a abordagem clássica com ngOnDestroy e Subjects de destruição manual, injetei o DestroyRef e apliquei o operador takeUntilDestroyed diretamente nos nossos pipes do RxJS. Isso atrela o ciclo de vida da subscrição ao ciclo de vida do componente, cancelando as escutas automaticamente de forma limpa e declarativa.