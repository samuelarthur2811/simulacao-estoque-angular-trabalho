import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.css']
})
export class ProductFormComponent implements OnInit {
  productForm!: FormGroup;
  sucessoMsg: string = '';
  erroMsg: string = '';


  produtosCadastrados: any[] = [];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {

    this.productForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      codigo: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9]+$')]],
      categoria: ['', Validators.required],
      quantidade: ['', [Validators.required, Validators.min(0)]],
      preco: ['', [Validators.required, Validators.min(0.01)]],
      descricao: ['', Validators.maxLength(200)],
      dataCadastro: ['', Validators.required]
    });
  }


  onSubmit(): void {
    if (this.productForm.valid) {


      this.produtosCadastrados.push({
        ...this.productForm.value,
        selecionado: false
      });

      this.sucessoMsg = 'Produto cadastrado com sucesso!';
      this.erroMsg = '';
      this.productForm.reset();
      setTimeout(() => this.sucessoMsg = '', 3000);

    } else {
      this.productForm.markAllAsTouched();
      this.erroMsg = 'Por favor, preencha todos os campos obrigatórios corretamente.';
      this.sucessoMsg = '';
    }
  }


  onReset(): void {
    this.productForm.reset();
    this.sucessoMsg = '';
    this.erroMsg = '';
  }


  get f() {
    return this.productForm.controls;
  }




  alternarSelecao(index: number): void {
    this.produtosCadastrados[index].selecionado = !this.produtosCadastrados[index].selecionado;
  }

  onRemoverSelecionados(): void {
    const temSelecionado = this.produtosCadastrados.some(p => p.selecionado);

    if (!temSelecionado) {
      alert('Por favor, marque a caixa de pelo menos um produto para remover.');
      return;
    }

    if (confirm('Deseja remover os produtos selecionados?')) {

      this.produtosCadastrados = this.produtosCadastrados.filter(p => !p.selecionado);
    }
  }


  onLimparLista(): void {
    if (confirm('Tem certeza que deseja apagar todos os produtos cadastrados?')) {
      this.produtosCadastrados = [];
    }
  }

  get temProdutoSelecionado(): boolean {
    return this.produtosCadastrados.some(p => p.selecionado);
  }
}

