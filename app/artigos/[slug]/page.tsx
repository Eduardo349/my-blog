import { getArtigoBySlug } from "@/lib/artigos";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

// ✅ SEO dinâmico — NEXT 15
export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { slug } = await params;

  const artigo = getArtigoBySlug(slug);

  if (!artigo) {
    return {
      title: "Artigo não encontrado",
      description: "Artigo inexistente"
    };
  }

  return {
    title: artigo.titulo,
    description: artigo.descricao
  };
}

// ✅ Página do artigo — NEXT 15
export default async function ArtigoPage({ params }: Props) {
  const { slug } = await params;

  const artigo = getArtigoBySlug(slug);

  if (!artigo) notFound();

  return (
    <article style={{ padding: "2rem" }}>
      <h1>{artigo.titulo}</h1>
      <p>
        ✍️ {artigo.autor} • 📅 {artigo.data}
      </p>

      <hr />


    <article
    style={{
      maxWidth: "800px",
      margin: "0 auto",
      padding: "2rem",
      lineHeight: "1.7"
    }}
  >
    <h1 style={{ fontSize: "2.2rem", marginBottom: "0.5rem" }}>
      {artigo.titulo}
    </h1>

    <p style={{ color: "#555", marginBottom: "1.5rem" }}>
      ✍️ {artigo.autor} • 📅 {artigo.data}
    </p>

    <hr style={{ marginBottom: "1.5rem" }} />

    <p>{artigo.conteudo}</p>
  </article>


      <p>{artigo.conteudo}</p>
    </article>

  );
}   