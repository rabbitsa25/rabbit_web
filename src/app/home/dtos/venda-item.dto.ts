
export interface VendaItemDto {
    id: number;
    produtoCode: string;
    produtoDescription: string;
    produtoMedida: string;
    quantidade: number;
    precoUnitario: number;
    desconto: number;
    descontoRat: number;
    acrescimo: number;
    acrescimoRat: number;
    precoTotal: number;
    createdAt: Date;
    updatedAt: Date;
}
