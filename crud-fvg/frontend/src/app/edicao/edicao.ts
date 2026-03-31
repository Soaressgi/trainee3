import { Component, signal, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Essencial para o [(ngModel)] funcionar
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService } from '../api';

@Component({
  selector: 'app-edicao',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './edicao.html'
})
export class Edicao implements OnInit {
  
  tarefaForm = signal({
    id: 0,
    titulo: '',
    descricao: '',
    concluida: false
  });

  private api = inject(ApiService);
  private route = inject(ActivatedRoute); 
  private router = inject(Router);       
  private cd = inject(ChangeDetectorRef); 

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.buscarPorId(Number(+id)).subscribe({
        next: (tarefa) => {
          this.tarefaForm.set(tarefa);
          this.cd.detectChanges();
        },
        error: (erro) => console.error('Erro ao buscar para edição:', erro)
      });
    }
  }

  updateField(field: string, value: any) {
    this.tarefaForm.update(prev => ({ ...prev, [field]: value }));
  }

  atualizar() {
    this.api.editarTarefa(this.tarefaForm().id, this.tarefaForm()).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (erro) => console.error('Erro ao atualizar:', erro)
    });
  }
}