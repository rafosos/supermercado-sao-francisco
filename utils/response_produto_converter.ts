import Produto from "@/classes/Produto";
import ProdutoResponse from "@/classes/ProdutoResponse";

export function response_produto_converter(response: ProdutoResponse){
    const produtos = new Array<Produto>();
    console.log(response)
    if(response.values.length > 1){
        response.values = response.values.slice(1);
        response.values.forEach(item => {
            produtos.push(new Produto(item[0], item[1], Number(item[2]), item[3]));
        });
    }
    return produtos;
}