"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="es">
      <body className="min-h-screen bg-[#1a1a1a] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <p className="text-[#c9704a] text-[11px] uppercase tracking-[0.4em] mb-4">
            Algo salió mal
          </p>
          <h1 className="font-serif text-4xl text-[#f5f0e8] mb-4">
            Error inesperado
          </h1>
          <p className="text-[#f5f0e8]/40 text-sm mb-8">
            Hemos registrado el problema. Puedes intentarlo de nuevo o volver
            al inicio.
          </p>
          <button
            onClick={reset}
            className="px-6 py-3 border border-[#c9704a] text-[#c9704a] text-[11px] uppercase tracking-[0.2em] hover:bg-[#c9704a] hover:text-[#f5f0e8] transition-all"
          >
            Intentar de nuevo
          </button>
        </div>
      </body>
    </html>
  );
}
