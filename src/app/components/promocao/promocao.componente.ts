import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Produto } from '../../models/produto.model';
import { CardProdutoComponent } from '../card-produto.component';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-promotions',
  imports: [CommonModule, CardProdutoComponent, HeaderComponent, FooterComponent, FormsModule],
  templateUrl: './promocao.componente.html',
  styleUrls: ['./promocao.componente.css'],
  standalone: true
})
export class PromotionsComponent implements OnInit {
  
  produtosEmPromocao: Produto[] = [];
  categoriaSelecionada: string | null = null;
  filtro50offSelecionado = false;
  termoBusca = '';
  ordenarPor = 'padrao';

  constructor() { }

  ngOnInit(): void {
    this.carregarDadosSimulados();
  }

  get quantidadeVestidosEmPromocao(): number {
    return this.produtosEmPromocao
      ? this.produtosEmPromocao.filter(p => p.categoria === 'Vestidos').length
      : 0;
  }

  carregarDadosSimulados(): void {
    this.produtosEmPromocao = [
      { id: 1, nome: 'Vestido Florido', imagemUrl: 'https://picsum.photos/seed/vestido1/400/600', preco: 150.00, precoPromotional: 120.00, desconto: 20, categoria: 'Vestidos' },
      { id: 2, nome: 'Calça Cargo Azul', imagemUrl: 'https://picsum.photos/seed/calca2/400/600', preco: 99.90, precoPromotional: 79.92, desconto: 20, categoria: 'Calças' },
      { id: 3, nome: 'Blusa de Tricô', imagemUrl: 'https://picsum.photos/seed/blusa3/400/600', preco: 180.00, precoPromotional: 108.00, desconto: 40, categoria: 'Blusas' },
      { id: 4, nome: 'Jaqueta de Couro', imagemUrl: 'https://picsum.photos/seed/jaqueta4/400/600', preco: 350.00, precoPromotional: 300.00, desconto: 14, categoria: 'Inverno' },
    ];
  }

  filtrarPor(category: string | null): void {
    this.categoriaSelecionada = category;
    this.filtro50offSelecionado = false;
  }

  filtrar50off(): void {
    this.filtro50offSelecionado = !this.filtro50offSelecionado;
    if (this.filtro50offSelecionado) {
      this.categoriaSelecionada = null;
    }
  }

  get produtosFiltrados(): Produto[] {
    let list = [...this.produtosEmPromocao];

    
    if (this.filtro50offSelecionado) {
      list = list.filter(p => p.desconto === 50);
    }

    
    if (this.categoriaSelecionada) {
      list = list.filter(p => p.categoria === this.categoriaSelecionada);
    }

   
    const q = (this.termoBusca || '').trim().toLowerCase();
    if (q) {
      list = list.filter(p => p.nome.toLowerCase().includes(q) || (p.categoria || '').toLowerCase().includes(q));
    }

  
    switch (this.ordenarPor) {
      case 'preco-crescente':
        list.sort((a, b) => (a.precoPromotional || a.preco) - (b.precoPromotional || b.preco));
        break;
      case 'preco-decrescente':
        list.sort((a, b) => (b.precoPromotional || b.preco) - (a.precoPromotional || a.preco));
        break;
      case 'desconto':
        list.sort((a, b) => (b.desconto || 0) - (a.desconto || 0));
        break;
      default:
        
        break;
    }

    return list;
  }
}


