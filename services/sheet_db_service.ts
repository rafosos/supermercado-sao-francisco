import ProdutoResponse from "@/classes/ProdutoResponse";
import { response_produto_converter } from "@/utils/response_produto_converter";
import { get } from "./service_base";

export default function DBService(){

    const getProdutos = () => {
        const promise = get<ProdutoResponse>("/values/produtos!a:d");
        return promise.then(res => response_produto_converter(res.data));
    }

    return {getProdutos}
}