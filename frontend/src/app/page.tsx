import Image from "next/image";
import { getApiHealth } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const health = await getApiHealth();
  const isHealthy = health?.status === "ok" && health.database === "ok";

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-between px-6 py-12">
      <header className="flex items-center justify-between border-b border-white/10 pb-6">
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Logotipo do Coletivo Quebra Mundo"
            width={44}
            height={44}
            className="rounded-sm object-contain"
          />
          <div>
            <p className="text-xs tracking-[0.2em] text-neutral-400 uppercase">
              Coletivo de Teatro
            </p>
            <h1 className="text-lg font-semibold text-neutral-100">
              Coletivo Quebra Mundo
            </h1>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
            isHealthy
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
              : "border-amber-500/40 bg-amber-500/10 text-amber-300"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isHealthy ? "bg-emerald-400" : "bg-amber-400"
            }`}
          />
          {isHealthy ? "API e banco conectados" : "API indisponível"}
        </span>
      </header>

      <section className="my-12 grid gap-8 md:grid-cols-2 md:items-center">
        <div className="space-y-4">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#d94e2a] uppercase">
            Em construção
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            O teatro como ferramenta de transformação.
          </h2>
          <p className="text-base leading-relaxed text-neutral-300">
            O Coletivo Quebra Mundo desenvolve Espetáculos, intervenções e
            Projetos Culturais que aproximam a arte do território e do Público.
            Em breve você poderá consultar o repertório completo, a agenda de
            Sessões em cartaz e ativar Lembretes.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/10 bg-neutral-900">
          <Image
            src="/images/hero.jpg"
            alt="Apresentação do Coletivo Quebra Mundo"
            width={800}
            height={533}
            className="h-64 w-full object-cover"
            priority
          />
        </div>
      </section>

      <footer className="border-t border-white/10 pt-6 text-xs text-neutral-500">
        Coletivo Quebra Mundo — Frontend Next.js conectado à API FastAPI (ADR-0001).
      </footer>
    </main>
  );
}
