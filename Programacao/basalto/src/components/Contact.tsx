"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle, CircleNotch } from "@phosphor-icons/react";

type Status = "idle" | "sending" | "sent";
type Errors = Partial<Record<"nome" | "email" | "mensagem", string>>;

const input =
  "h-12 w-full border border-line bg-bg px-4 text-base text-ink placeholder:text-muted outline-none transition-colors focus:border-ink aria-[invalid=true]:border-[#c2341b]";

function validate(data: FormData): Errors {
  const errors: Errors = {};
  if (!String(data.get("nome") ?? "").trim()) errors.nome = "Informe seu nome.";
  const email = String(data.get("email") ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Informe um e-mail válido.";
  if (String(data.get("mensagem") ?? "").trim().length < 10)
    errors.mensagem = "Conte um pouco mais sobre a obra (mínimo de 10 caracteres).";
  return errors;
}

export function Contact() {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate(new FormData(e.currentTarget));
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    // Demo only: no backend wired up.
    setTimeout(() => setStatus("sent"), 1400);
  }

  return (
    <section id="contato" className="mx-auto max-w-[1400px] px-4 py-28 md:px-8 md:py-40">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <h2 className="font-wide text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-6xl">
            Vamos conversar sobre a sua obra.
          </h2>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-muted">
            Um engenheiro da nossa equipe retorna em até um dia útil com os
            próximos passos.
          </p>
          <dl className="mt-12 grid grid-cols-1 gap-6 text-[15px] sm:grid-cols-2">
            <div>
              <dt className="text-muted">Telefone</dt>
              <dd className="mt-1 text-lg font-medium">
                <a href="tel:+553130478812" className="hover:text-accent">+55 (31) 3047-8812</a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">E-mail</dt>
              <dd className="mt-1 text-lg font-medium">
                <a href="mailto:obras@basalto.com.br" className="hover:text-accent">obras@basalto.com.br</a>
              </dd>
            </div>
          </dl>
        </motion.div>

        <div className="relative lg:col-span-6 lg:col-start-7">
          <AnimatePresence mode="wait" initial={false}>
            {status === "sent" ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex min-h-[460px] flex-col items-start justify-center border border-line bg-surface p-10"
                role="status"
              >
                <CheckCircle size={44} weight="light" className="text-accent" />
                <h3 className="mt-6 font-wide text-3xl font-bold tracking-[-0.02em]">Pedido recebido.</h3>
                <p className="mt-3 max-w-[38ch] text-muted">
                  Obrigado. Vamos analisar as informações e responder no e-mail
                  informado.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 text-[15px] font-medium underline underline-offset-4 hover:text-accent"
                >
                  Enviar outro pedido
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={onSubmit}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-6 sm:grid-cols-2"
              >
                <Field label="Nome" name="nome" error={errors.nome} autoComplete="name" />
                <Field label="E-mail" name="email" type="email" error={errors.email} autoComplete="email" />
                <Field label="Telefone (opcional)" name="telefone" type="tel" autoComplete="tel" />
                <div className="flex flex-col gap-2">
                  <label htmlFor="tipo" className="text-[14px] font-medium">Tipo de obra</label>
                  <select id="tipo" name="tipo" className={input} defaultValue="Residencial">
                    <option>Residencial</option>
                    <option>Corporativo</option>
                    <option>Industrial e logístico</option>
                    <option>Retrofit</option>
                    <option>Incorporação</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <label htmlFor="mensagem" className="text-[14px] font-medium">Sobre a obra</label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    rows={5}
                    aria-invalid={!!errors.mensagem}
                    aria-describedby="mensagem-help"
                    className={`${input} h-auto py-3`}
                  />
                  <p id="mensagem-help" className={`text-[13px] ${errors.mensagem ? "text-[#c2341b] dark:text-[#ff7a5c]" : "text-muted"}`}>
                    {errors.mensagem ?? "Localização, metragem aproximada e prazo desejado ajudam bastante."}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group inline-flex h-14 items-center gap-3 whitespace-nowrap bg-accent px-7 text-base font-semibold text-accent-ink transition-transform active:scale-[0.98] disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        Enviando
                        <CircleNotch size={18} weight="bold" className="animate-spin" />
                      </>
                    ) : (
                      <>
                        Solicitar orçamento
                        <ArrowRight size={18} weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  autoComplete?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-[14px] font-medium">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={input}
      />
      {error && (
        <p id={`${name}-error`} className="text-[13px] text-[#c2341b] dark:text-[#ff7a5c]">
          {error}
        </p>
      )}
    </div>
  );
}
