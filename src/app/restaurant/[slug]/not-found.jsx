import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>404</h1>
      <p>Oups… la restaurant que vous cherchez n’existe pas.</p>
      <Link href="/"><button style={{ marginTop: "30px" }} className="orderButton">Retour à l'accueil</button></Link>
    </div>
  );
}