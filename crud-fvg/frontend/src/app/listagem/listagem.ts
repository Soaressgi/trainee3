import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../api';

@Component({
  selector: 'app-listagem',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './listagem.html',
  styleUrls: ['./listagem.scss']
})
export class Listagem implements OnInit {
  
  tarefas = signal<any[]>([]);
  
  private api = inject(ApiService);

  ngOnInit() {
    this.carregarDados();
  }

  carregarDados() {
    this.api.listarTarefas().subscribe({
      next: (dados) => {
      this.tarefas.set(dados);
        console.log('O Signal foi atualizado com:', dados);
      },
      error: (erro) => {
        console.error('Erro na API:', erro);
      }
    });
  }

  excluir(id: number) {
    if (confirm('Deseja excluir?')) {
      this.api.excluirTarefa(id).subscribe(() => this.carregarDados());
    }
  }
}