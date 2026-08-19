import { useEffect, useRef } from "react";
import { Link } from "react-router";

function NotFoundPage() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    document.title = "Página não encontrada | Agenda da Cidade";
    headingRef.current?.focus();
  }, []);
  return (
    <main>
      <h1 ref={headingRef} tabIndex={-1}>
        Página não encontrada
      </h1>
      <p>Não foi possível encontrar o conteúdo solicitado.</p>
      <Link to="/eventos">Voltar para Eventos</Link>
    </main>
  );
}

export default NotFoundPage;
