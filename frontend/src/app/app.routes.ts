// Rotas do front. A tela principal fica em /financeiro (não na raiz "/").
// Quem abrir "/" ou um endereço que não existe é mandado para /financeiro.
import { Routes } from '@angular/router';
import { Financeiro } from './financeiro/financeiro';

export const routes: Routes = [
  { path: 'financeiro', component: Financeiro, title: 'Gestor Financeiro' },
  { path: '', redirectTo: 'financeiro', pathMatch: 'full' },
  { path: '**', redirectTo: 'financeiro' },
];
