import { IEPagamento } from "./e-pagamento";

export interface IConfig {
    flowBaseUrl: string;
    codeUf: number;
    nserieSAT: string;
    signAC: string;
    zipcode: string;
    addressName: string;
    addressNumber: string;
    addressCity: string;
    addressCpl: string;
    addressNeiborhood: string;
    addressState: string;
    emitirLitro: number;
    controleEstoque: number;
    pagamentos: IEPagamento[];
}
