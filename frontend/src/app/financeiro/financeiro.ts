// Tela do Gestor Financeiro.
// Aqui ficam: o formulário de cadastro, a lista com filtro, o saldo e o gráfico de pizza.
import { Component, OnInit } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransacaoService } from '../transacao-service';
import { CATEGORIAS, CORES_CATEGORIAS, Transacao } from '../transacao-interface';

@Component({
  selector: 'app-financeiro',
  imports: [FormsModule, CurrencyPipe, DatePipe, DecimalPipe],
  templateUrl: './financeiro.html',
  styleUrl: './financeiro.css',
})
export class Financeiro implements OnInit {


  categorias = CATEGORIAS;
  transacoes: Transacao[] = [];
  filtro = '';
  erro = '';

  // Dados digitados no formulário
  form: Transacao = this.novoFormulario();


  // O service é recebido pelo construtor
  constructor(private transacaoService: TransacaoService) {}


  // Quando a tela abre, busca as transações na API
  ngOnInit(): void {
    this.carregar();
  }


  // ================= Comunicação com a API =================

  // GET: busca todas as transações
  carregar(): void {
    this.transacaoService.listar().subscribe({
      next: (lista) => {
        this.transacoes = lista;
        this.erro = '';
      },
      error: () => {
        this.erro = 'Não foi possível falar com a API. Ela está rodando na porta 3000?';
      },
    });
  }

  // POST: cadastra a transação do formulário
  salvar(): void {
    this.transacaoService.criar(this.form).subscribe({
      next: () => {
        this.form = this.novoFormulario();
        this.carregar();
      },
      error: () => {
        this.erro = 'Erro ao salvar a transação.';
      },
    });
  }

  // DELETE: exclui a transação depois de pedir confirmação
  excluir(transacao: Transacao): void {
    const confirmou = confirm('Excluir "' + transacao.descricao + '"?');

    if (confirmou && transacao._id) {
      this.transacaoService.excluir(transacao._id).subscribe(() => this.carregar());
    }
  }


  // ================= Formulário =================

  // Formulário em branco, com a data de hoje já preenchida
  novoFormulario(): Transacao {
    const hoje = new Date().toISOString().slice(0, 10);

    return {
      descricao: '',
      valor: 0,
      tipo: 'saida',
      categoria: 'Alimentação',
      data: hoje,
    };
  }


  // ================= Lista e saldo =================

  // Transações da categoria escolhida no filtro (ou todas, se o filtro estiver vazio)
  get transacoesFiltradas(): Transacao[] {
    if (this.filtro === '') {
      return this.transacoes;
    }

    return this.transacoes.filter((t) => t.categoria === this.filtro);
  }

  // Soma de todas as entradas
  get totalEntradas(): number {
    return this.somarPorTipo('entrada');
  }

  // Soma de todas as saídas
  get totalSaidas(): number {
    return this.somarPorTipo('saida');
  }

  // Saldo = entradas - saídas
  get saldo(): number {
    return this.totalEntradas - this.totalSaidas;
  }

  // Soma o valor das transações de um tipo ('entrada' ou 'saida')
  somarPorTipo(tipo: string): number {
    let total = 0;

    for (const t of this.transacoes) {
      if (t.tipo === tipo) {
        total += t.valor;
      }
    }

    return total;
  }

  // Cor de cada categoria (usada na etiqueta, na lista e no gráfico)
  cor(categoria: string): string {
    return CORES_CATEGORIAS[categoria];
  }


  // ================= Gráfico de pizza (bônus) =================

  // Quanto foi gasto em cada categoria e quanto isso representa (%) do total de saídas
  get gastosPorCategoria(): { categoria: string; total: number; percentual: number }[] {
    const resultado = [];

    for (const categoria of this.categorias) {
      let total = 0;

      for (const t of this.transacoes) {
        if (t.tipo === 'saida' && t.categoria === categoria) {
          total += t.valor;
        }
      }

      if (total > 0) {
        const percentual = (total / this.totalSaidas) * 100;
        resultado.push({ categoria, total, percentual });
      }
    }

    return resultado;
  }

  // Monta o fundo do gráfico com "conic-gradient" do CSS.
  // Cada categoria vira uma fatia: começa onde a anterior terminou.
  // Ex.: conic-gradient(laranja 0% 60%, azul 60% 100%)
  get fundoDaPizza(): string {
    const fatias = [];
    let inicio = 0;

    for (const gasto of this.gastosPorCategoria) {
      const fim = inicio + gasto.percentual;
      fatias.push(this.cor(gasto.categoria) + ' ' + inicio + '% ' + fim + '%');
      inicio = fim;
    }

    return 'conic-gradient(' + fatias.join(', ') + ')';
  }
}
