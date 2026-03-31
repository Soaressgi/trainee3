import { Routes } from '@angular/router';
import { Listagem } from './listagem/listagem';
import { Criacao } from './criacao/criacao';
import { Edicao } from './edicao/edicao';

export const routes: Routes = [
  { path: '', component: Listagem },
  { path: 'novo', component: Criacao },
  { path: 'editar/:id', component: Edicao },
  { path: '**', redirectTo: '' }
];