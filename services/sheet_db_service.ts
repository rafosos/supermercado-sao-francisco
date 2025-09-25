import Produto from "@/classes/Produto";
import ProdutoResponse from "@/classes/ProdutoResponse";
import { response_produto_converter } from "@/utils/response_produto_converter";
import { get, post } from "./service_base";

export default function DBService(){

    const getProdutos = () => {
        const promise = get<ProdutoResponse>("/values/produtos!a:e");
        return promise.then(res => response_produto_converter(res.data));
    }

    const salvarProduto = (produto: Produto) => {
        const promise = post<boolean>("/values/produtos!a:e:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS", 
            {
                range: "produtos!a:e", 
                majorDimension: "ROWS", 
                values: [produto.nome_produto, produto.codigo_barras, produto.valor, produto.descricao, produto.foto]
            });
        return promise.then(res => res.data);
    }

    return {getProdutos, salvarProduto}
}