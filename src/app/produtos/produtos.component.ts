import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { IProduct } from './interfaces/product.model';
import { ProductService } from './produtos.service';

@Component({
  selector: 'app-produtos',
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.scss'],
})
export class ProdutosComponent implements OnInit {
  products: IProduct[] = [];
  productForm: FormGroup;
  qtd: { [key: number]: string } = {};

  constructor(
    private readonly productService: ProductService,
    private readonly fb: FormBuilder
  ) {
    this.productForm = this.fb.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      balance: [0, [Validators.required, Validators.min(0)]],
      active: [1, Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAllProducts().subscribe((products) => {
      this.products = products;
      this.products.forEach((product) => {
        this.qtd[product.id] = '';
      });
    });
  }

  createProduct(): void {
    if (this.productForm.valid) {
      this.productService
        .createProduct(this.productForm.value)
        .subscribe((product) => {
          this.products.push(product);
          this.productForm.reset({ active: 1, balance: 0 });
        });
    }
  }

  editProduct(product: IProduct): void {
    this.productForm.setValue({
      code: product.code,
      name: product.name,
      balance: product.balance,
      active: product.active,
    });
  }

  updateProduct(id: number): void {
    if (this.productForm.valid) {
      this.productService
        .updateProduct(id, this.productForm.value)
        .subscribe((updatedProduct) => {
          const index = this.products.findIndex(
            (p) => p.id === updatedProduct.id
          );
          this.products[index] = updatedProduct;
          this.productForm.reset({ active: 1, balance: 0 });
        });
    }
  }

  deleteProduct(id: number): void {
    this.productService.deleteProduct(id).subscribe(() => {
      this.products = this.products.filter((p) => p.id !== id);
    });
  }

  incrementBalance(id: number, amount: string): void {
    Swal.fire({
      title: 'Você tem certeza?',
      text: `Você realmente deseja adicionar essa quantidade ao estoque? ${amount}L`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sim',
      cancelButtonText: 'Cancelar',
    }).then((result: any) => {
      console.log(result);

      if (result.isConfirmed) {
        this.productService
          .incrementBalance(id, this.parseStringToFloat(amount))
          .subscribe((updatedProduct) => {
            const index = this.products.findIndex(
              (p) => p.id === updatedProduct.id
            );
            this.products[index] = updatedProduct;
          });
      }
    });
  }

  parseStringToFloat(amount: string, precision: number = 3) {
    return parseFloat(amount.toString().replace('.', '').replace(',', '.'));
  }

  decrementBalance(id: number, amount: string): void {
    Swal.fire({
      title: 'Você tem certeza?',
      text: `Você realmente deseja remover essa quantidade ao estoque? ${amount}L`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sim',
      cancelButtonText: 'Cancelar',
    }).then((result: any) => {
      if (result.isConfirmed) {
        this.productService
          .decrementBalance(id, this.parseStringToFloat(amount))
          .subscribe((updatedProduct) => {
            const index = this.products.findIndex(
              (p) => p.id === updatedProduct.id
            );
            this.products[index] = updatedProduct;
          });
      }
    });
  }
  reload() {
    this.loadProducts();
  }
}
