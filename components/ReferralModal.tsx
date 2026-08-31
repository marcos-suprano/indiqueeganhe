"use client";

import { FormEvent, useState } from "react";

interface FormState {
  referrerName: string;
  referrerPhone: string;
  friend1Name: string;
  friend1Phone: string;
  friend2Name: string;
  friend2Phone: string;
}

const EMPTY_FORM: FormState = {
  referrerName: "",
  referrerPhone: "",
  friend1Name: "",
  friend1Phone: "",
  friend2Name: "",
  friend2Phone: "",
};

type SubmitState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success" }
  | { status: "error"; message: string };

export default function ReferralModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  function update(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitState({ status: "loading" });

    try {
      const res = await fetch("/api/indicacoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setSubmitState({ status: "error", message: data.error || "Não foi possível enviar sua indicação." });
        return;
      }

      setSubmitState({ status: "success" });
    } catch {
      setSubmitState({ status: "error", message: "Erro de conexão. Tente novamente." });
    }
  }

  if (submitState.status === "success") {
    return (
      <Overlay onClose={onClose}>
        <div className="text-center py-6">
          <div className="text-4xl mb-3">🎉</div>
          <h2 className="text-xl font-semibold mb-2 text-white">Indicação enviada!</h2>
          <p className="text-sm text-zinc-400">
            Seu presente de desconto já está garantido. Seus amigos vão receber uma mensagem com o link para
            desbloquear o presente deles.
          </p>
          <button
            onClick={onClose}
            className="mt-6 rounded-full bg-brand px-6 py-2 text-white font-medium hover:bg-brand-dark transition"
          >
            Fechar
          </button>
        </div>
      </Overlay>
    );
  }

  return (
    <Overlay onClose={onClose}>
      <h2 className="text-xl font-semibold mb-1 text-white">Indique e ganhe</h2>
      <p className="text-sm text-zinc-400 mb-5">
        Preencha seus dados e os de dois amigos para liberar seu presente.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Fieldset legend="Você">
          <Field
            label="Seu nome"
            value={form.referrerName}
            onChange={(v) => update("referrerName", v)}
            required
          />
          <Field
            label="Seu número (WhatsApp)"
            value={form.referrerPhone}
            onChange={(v) => update("referrerPhone", v)}
            placeholder="(11) 91234-5678"
            type="tel"
            required
          />
        </Fieldset>

        <Fieldset legend="Amigo 1">
          <Field
            label="Nome do amigo"
            value={form.friend1Name}
            onChange={(v) => update("friend1Name", v)}
            required
          />
          <Field
            label="Número do amigo (WhatsApp)"
            value={form.friend1Phone}
            onChange={(v) => update("friend1Phone", v)}
            placeholder="(11) 91234-5678"
            type="tel"
            required
          />
        </Fieldset>

        <Fieldset legend="Amigo 2">
          <Field
            label="Nome do amigo"
            value={form.friend2Name}
            onChange={(v) => update("friend2Name", v)}
            required
          />
          <Field
            label="Número do amigo (WhatsApp)"
            value={form.friend2Phone}
            onChange={(v) => update("friend2Phone", v)}
            placeholder="(11) 91234-5678"
            type="tel"
            required
          />
        </Fieldset>

        {submitState.status === "error" && (
          <p className="text-sm text-red-400">{submitState.message}</p>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full border border-white/15 px-4 py-2 font-medium text-white hover:bg-white/5 transition"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={submitState.status === "loading"}
            className="flex-1 rounded-full bg-brand px-4 py-2 text-white font-medium hover:bg-brand-dark transition disabled:opacity-60"
          >
            {submitState.status === "loading" ? "Enviando..." : "Indicar"}
          </button>
        </div>
      </form>
    </Overlay>
  );
}

function Overlay({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-surface border border-white/10 p-6 shadow-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

function Fieldset({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-3 rounded-xl border border-white/10 p-3">
      <legend className="px-1 text-xs font-semibold uppercase tracking-wide text-brand">{legend}</legend>
      {children}
    </fieldset>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-zinc-300">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-zinc-600 outline-none focus:ring-2 focus:ring-brand"
      />
    </label>
  );
}
