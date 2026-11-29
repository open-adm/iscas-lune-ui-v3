import { rotaListarCategorias } from "@/api/rotas/CategoriaRotasApi";
import { rotas } from "@/config/ConfigRotas";
import type { ICategoria } from "@/types/Categoria";
import { limparAcentuacao } from "@/utils/LimparAcentuacao";
import { MetadataRoute } from "next";

const baseUrl = "https://loja.iscaslune.com.br" as const;

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const apiUrl = process.env.NEXT_PUBLIC_URL_API;
    if (!apiUrl) {
        throw new Error("NEXT_PUBLIC_URL_API não configurada para gerar o sitemap.");
    }

    const response = await fetch(`${apiUrl.replace(/\/+$/, "")}/${rotaListarCategorias}`, {
        cache: "no-store",
        headers: {
            Origin: process.env.NODE_ENV === "development" ? "http://localhost:8082" : baseUrl,
        },
        signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
        throw new Error(`Falha ao consultar as categorias do sitemap (HTTP ${response.status}).`);
    }

    const categorias: ICategoria[] = await response.json();
    const slugs = new Set(categorias.map(({ descricao }) => limparAcentuacao(descricao)).filter(Boolean));
    const categoriasUrls = Array.from(slugs, (slug) => ({
        url: `${baseUrl}${rotas.produto}/${slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.7,
    }));

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: "daily" as const,
            priority: 1,
        },
        {
            url: `${baseUrl}/login`,
            lastModified: new Date(),
            changeFrequency: "daily" as const,
            priority: 0.9,
        },
        {
            url: `${baseUrl}/produto`,
            lastModified: new Date(),
            changeFrequency: "daily" as const,
            priority: 0.8,
        },
        ...categoriasUrls
    ];
}
