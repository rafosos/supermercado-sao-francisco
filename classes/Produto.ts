export default class Produto{
    constructor(nome_produto: string, codigo_barras: string, valor: number, foto?: string){
        this.nome_produto = nome_produto;
        this.codigo_barras = codigo_barras;
        this.valor = valor;
        this.foto = foto;
    }
    nome_produto: string;
    codigo_barras: string;
    valor: number;
    foto: string | undefined;
} 