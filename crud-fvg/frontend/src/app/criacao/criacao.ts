import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Router, RouterLink } from '@angular/router';

import { ApiService } from '../api'; 

@Component({
  selector: 'app-criacao',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], 
  templateUrl: './criacao.html'
})
export class Criacao {
  
  tarefaForm = signal({
    titulo: '',
    descricao: ''
  });
  
  private api = inject(ApiService);
  private router = inject(Router);

  updateField(field: string, value: string) {
    this.tarefaForm.update(prev => ({ ...prev, [field]: value }));
  }

  salvar() {
    if (!this.tarefaForm().titulo.trim() || !this.tarefaForm().descricao.trim()) {
      alert('Por favor, digite um título e uma descrição para a tarefa!');
      return;
    }

   const dadosParaSalvar = this.tarefaForm();

    this.api.criarTarefa(dadosParaSalvar).subscribe({
      next: () => {
        alert('Tarefa criada com sucesso!');
       this.router.navigate(['/']); 
      },
      error: (erro) => {
        console.error('Erro ao criar tarefa:', erro);
        alert('Ops, deu um erro ao salvar no banco.');
      }
    });
  }
}