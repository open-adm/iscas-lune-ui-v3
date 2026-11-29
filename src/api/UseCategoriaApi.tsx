import { useApi } from "@/hooks/UseApi";
import { ICategoria } from "@/types/Categoria";
import { rotaListarCategorias } from "./rotas/CategoriaRotasApi";

export function useCategoriaApi() {
    const api = useApi({
        method: "GET",
        url: rotaListarCategorias,
        statusInicial: "loading",
    });

    async function listar(): Promise<ICategoria[] | undefined> {
        return await api.action()
    }

    return {
        listar
    }
}
