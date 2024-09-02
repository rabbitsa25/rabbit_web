import { VendaItemDto } from "./venda-item.dto";
import { VendaPagamentoDto } from "./venda-pagamento.dto";

export interface VendaDto {
  id: number;
  tip: number;
  mod: number;
  serieOrigin: string;
  serie: string;
  nrNfOrigin: number;
  nrNf: number;
  cnpj: string;
  docDestinatario: string;
  dhEmi: string;
  dhEmiCanc: string;
  total: number;
  addition: number;
  discount: number;
  chave: string;
  chaveCanc: string;
  filePath: string;
  cancelFilePath: string;
  cancelled: number;
  itens: VendaItemDto[];
  pagamentos: VendaPagamentoDto[];
  createdAt: Date;
  updatedAt: Date;
}
