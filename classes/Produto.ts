export default class Produto{
    constructor(nome_produto: string, codigo_barras: string, valor: number, descricao?: string, foto?: string){
        this.nome_produto = nome_produto;
        this.codigo_barras = codigo_barras;
        this.valor = Number.isNaN(valor) ? 0 : valor;
        console.log(Number.isNaN(valor))
        this.descricao = descricao;
        this.foto = foto;
    }
    nome_produto: string;
    codigo_barras: string;
    valor: number;
    descricao: string | undefined;
    foto: string | undefined;
} 