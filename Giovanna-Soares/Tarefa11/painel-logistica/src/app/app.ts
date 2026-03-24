import { Component, ViewChild, AfterViewInit, inject, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { LogisticaService } from './logistica'; 
import { debounceTime } from 'rxjs/operators';
// 🌟 O GRANDE FLEX: Importando as ferramentas do Angular Moderno (Interoperação com RxJS)
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html', 
  styleUrl: './app.css'      
})
export class App implements AfterViewInit {
  @ViewChild('formLogistica') formLogistica!: NgForm;
  
  private logisticaService = inject(LogisticaService);
  
  private destroyRef = inject(DestroyRef);

  painel = toSignal(this.logisticaService.painelEntregador$, { initialValue: [] }); 

  pedido = {
    nomeCliente: '', emailContato: '', senhaAcesso: '', telefone: '', 
    dataEntrega: '', tipoCarga: '', entregadorId: '', prioridade: 'Baixa', 
    instrucoes: '', seguroCarga: false, aceitaTermos: false
  };

  entregadores = ['ENT-001', 'ENT-002', 'ENT-003'];
  tiposCarga = ['Padrão', 'Frágil', 'Refrigerada', 'Perigosa'];
  prioridades = ['Baixa', 'Média', 'Alta'];

  constructor() {
    const rascunho = localStorage.getItem('pedidoDraft');
    if (rascunho) this.pedido = JSON.parse(rascunho);
  }

  ngAfterViewInit() {
    this.formLogistica.valueChanges?.pipe(
      debounceTime(1000),
      takeUntilDestroyed(this.destroyRef) 
    ).subscribe(valores => {
      localStorage.setItem('pedidoDraft', JSON.stringify(this.pedido));
      console.log('Rascunho salvo automaticamente!');
    });
  }

  onSubmit(form: NgForm) {
    if (form.valid) {
      const novoPedido = {
        pedidoId: `MANUAL-${Math.floor(Math.random() * 1000)}`,
        status: 'pendente_coleta',
        entregadorId: this.pedido.entregadorId,
        prioridade: this.pedido.prioridade,
        timestamp: new Date()
      };

      this.logisticaService.pedidoManual$.next(novoPedido);
      alert(`Sucesso! Pedido ${novoPedido.pedidoId} injetado na esteira reativa!`);
      
      form.resetForm({ prioridade: 'Baixa' });
      localStorage.removeItem('pedidoDraft');
    }
  }
}