import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormArray, FormRecord, FormControl } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class FormularioComponent {
  meuFormulario: any;

  constructor(private fb: FormBuilder) {
    this.meuFormulario = this.fb.group({
      nome: ['', Validators.required],
      
      // FormArray
      habilidades: this.fb.array([
        this.fb.control('', Validators.required)
      ]),

      // FormRecord
      redesSociais: this.fb.record<FormControl<string | null>>({})
    });
  }

  get habilidades() { return this.meuFormulario.get('habilidades') as FormArray; }
  get redesSociais() { return this.meuFormulario.get('redesSociais') as FormRecord; }
  get chavesRedesSociais() { return Object.keys(this.redesSociais.controls); }

  adicionarHabilidade() {
    this.habilidades.push(this.fb.control('', Validators.required));
  }

  adicionarRedeSocial(nomeRede: string) {
    if (nomeRede && !this.redesSociais.contains(nomeRede)) {
      this.redesSociais.addControl(nomeRede, this.fb.control('', Validators.required));
    }
  }

  salvar() {
    console.log('Dados submetidos:', this.meuFormulario.value);
  }
}