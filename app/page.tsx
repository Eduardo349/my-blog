import Link from "next/link";
import { getArtigos } from "@/lib/artigos";

export default async function Home() {
  const artigos = getArtigos();

  return (
    <main
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "2rem"
      }}
    >
      {/* TÍTULO CENTRALIZADO */}
      <h1
        style={{
          textAlign: "center",
          fontSize: "2.5rem",
          marginBottom: "2rem"
        }}
      >
        📚 Blog Tech
      </h1>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {artigos.map((artigo) => (
          <li
            key={artigo.id}
            style={{
              marginBottom: "2rem",
              padding: "1.5rem",
              border: "1px solid #ddd",
              borderRadius: "8px"
            }}
          >
            <h2>{artigo.titulo}</h2>
            <p>{artigo.descricao}</p>

            <Link
              href={`/artigos/${artigo.slug}`}
              style={{
                color: "#2563eb",
                fontWeight: "bold"
              }}
            >
              Ler artigo →
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}