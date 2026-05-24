"use client";

import { useState, useId } from "react";
import Link from "next/link";

interface ReservationData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes: string;
}

interface SavedReservation extends ReservationData {
  ref: string;
  createdAt: string;
}

function generateRef(): string {
  const now = new Date();
  const datePart = now.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `BN-${datePart}-${rand}`;
}

function getMinDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

const timeSlots = [
  "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "20:00", "20:30",
  "21:00", "21:30", "22:00", "22:30",
];

const guestOptions = Array.from({ length: 10 }, (_, i) => i + 1);

const initialForm: ReservationData = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  guests: 2,
  notes: "",
};

type FieldError = Partial<Record<keyof ReservationData, string>>;

function validate(data: ReservationData): FieldError {
  const errors: FieldError = {};
  if (!data.name.trim()) errors.name = "El nombre es obligatorio";
  if (!data.email.trim()) {
    errors.email = "El email es obligatorio";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Email no válido";
  }
  if (!data.date) errors.date = "Elige una fecha";
  if (!data.time) errors.time = "Elige una hora";
  return errors;
}

export default function ReservasPage() {
  const formId = useId();
  const [form, setForm] = useState<ReservationData>(initialForm);
  const [errors, setErrors] = useState<FieldError>({});
  const [confirmed, setConfirmed] = useState<SavedReservation | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "guests" ? Number(value) : value,
    }));
    if (errors[name as keyof ReservationData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSubmitting(true);
    // Simulate async save
    setTimeout(() => {
      const reservation: SavedReservation = {
        ...form,
        ref: generateRef(),
        createdAt: new Date().toISOString(),
      };

      try {
        const existing = JSON.parse(
          localStorage.getItem("bn_reservations") ?? "[]"
        ) as SavedReservation[];
        localStorage.setItem(
          "bn_reservations",
          JSON.stringify([...existing, reservation])
        );
      } catch {
        // localStorage may be unavailable in some contexts
      }

      setConfirmed(reservation);
      setSubmitting(false);
    }, 600);
  }

  function handleReset() {
    setConfirmed(null);
    setForm(initialForm);
    setErrors({});
  }

  // ── CONFIRMATION ────────────────────────────────────────────────────
  if (confirmed) {
    const dateStr = new Date(confirmed.date).toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    return (
      <main className="min-h-screen pt-16 flex items-center justify-center px-6">
        <div className="max-w-lg w-full text-center">
          {/* Check icon */}
          <div className="w-16 h-16 border border-terra/50 flex items-center justify-center mx-auto mb-8">
            <svg
              className="w-8 h-8 text-terra"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <p className="text-terra text-[11px] uppercase tracking-[0.4em] mb-3">
            Reserva confirmada
          </p>
          <h1 className="font-serif text-4xl text-cream mb-4">
            ¡Hasta pronto, {confirmed.name.split(" ")[0]}!
          </h1>
          <p className="text-cream/50 text-sm mb-10">
            Te esperamos el{" "}
            <strong className="text-cream">{dateStr}</strong> a las{" "}
            <strong className="text-cream">{confirmed.time}</strong> para{" "}
            <strong className="text-cream">
              {confirmed.guests}{" "}
              {confirmed.guests === 1 ? "persona" : "personas"}
            </strong>
            .
          </p>

          {/* Reference card */}
          <div className="border border-cream/10 p-8 mb-10 text-left">
            <p className="text-[10px] uppercase tracking-[0.3em] text-cream/30 mb-2">
              Número de referencia
            </p>
            <p className="font-serif text-3xl text-terra tracking-widest mb-6">
              {confirmed.ref}
            </p>
            <div className="text-sm text-cream/40 space-y-1">
              <p>
                <span className="text-cream/20 mr-2">Fecha:</span>
                {dateStr}
              </p>
              <p>
                <span className="text-cream/20 mr-2">Hora:</span>
                {confirmed.time}
              </p>
              <p>
                <span className="text-cream/20 mr-2">Personas:</span>
                {confirmed.guests}
              </p>
              {confirmed.notes && (
                <p>
                  <span className="text-cream/20 mr-2">Notas:</span>
                  {confirmed.notes}
                </p>
              )}
            </div>
          </div>

          <p className="text-cream/25 text-xs mb-8">
            Guarda tu número de referencia. Cancela o modifica llamando al{" "}
            <a
              href="tel:+34910123456"
              className="underline hover:text-cream/50"
            >
              +34 910 123 456
            </a>{" "}
            con al menos 24h de antelación.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleReset}
              className="px-6 py-3 border border-cream/20 text-cream/60 text-[11px] uppercase tracking-[0.2em] hover:border-cream/40 hover:text-cream transition-all"
            >
              Nueva reserva
            </button>
            <Link
              href="/carta"
              className="px-6 py-3 border border-terra text-terra text-[11px] uppercase tracking-[0.2em] hover:bg-terra hover:text-cream transition-all"
            >
              Ver la carta
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // ── FORM ────────────────────────────────────────────────────────────
  const fieldClass = (hasError: boolean) =>
    `w-full bg-carbon-light border ${
      hasError ? "border-red-800" : "border-cream/15"
    } text-cream text-sm px-4 py-3 placeholder:text-cream/20 focus:outline-none focus:border-terra transition-colors`;

  const labelClass = "block text-[10px] uppercase tracking-[0.2em] text-cream/40 mb-2";
  const errorClass = "text-red-500/80 text-xs mt-1";

  return (
    <main className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-20 px-6 bg-carbon-light border-b border-cream/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-terra text-[11px] uppercase tracking-[0.4em] mb-4">
            Haz tu reserva
          </p>
          <h1 className="font-serif text-5xl md:text-6xl text-cream mb-4">
            Reserva tu mesa
          </h1>
          <p className="text-cream/40 text-sm max-w-md mx-auto">
            Rellena el formulario y recibirás confirmación inmediata con tu
            número de referencia.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 px-6">
        <div className="max-w-2xl mx-auto">
          <form
            id={formId}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-8"
          >
            {/* Personal data */}
            <fieldset className="space-y-5">
              <legend className="text-[10px] uppercase tracking-[0.3em] text-terra mb-5">
                Datos de contacto
              </legend>

              <div>
                <label htmlFor={`${formId}-name`} className={labelClass}>
                  Nombre completo *
                </label>
                <input
                  id={`${formId}-name`}
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="María García"
                  className={fieldClass(!!errors.name)}
                />
                {errors.name && <p className={errorClass}>{errors.name}</p>}
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor={`${formId}-email`} className={labelClass}>
                    Email *
                  </label>
                  <input
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="maria@ejemplo.com"
                    className={fieldClass(!!errors.email)}
                  />
                  {errors.email && (
                    <p className={errorClass}>{errors.email}</p>
                  )}
                </div>
                <div>
                  <label htmlFor={`${formId}-phone`} className={labelClass}>
                    Teléfono
                  </label>
                  <input
                    id={`${formId}-phone`}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+34 600 000 000"
                    className={fieldClass(false)}
                  />
                </div>
              </div>
            </fieldset>

            {/* Reservation data */}
            <fieldset className="space-y-5">
              <legend className="text-[10px] uppercase tracking-[0.3em] text-terra mb-5">
                Detalles de la reserva
              </legend>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor={`${formId}-date`} className={labelClass}>
                    Fecha *
                  </label>
                  <input
                    id={`${formId}-date`}
                    name="date"
                    type="date"
                    min={getMinDate()}
                    value={form.date}
                    onChange={handleChange}
                    className={`${fieldClass(!!errors.date)} [color-scheme:dark]`}
                  />
                  {errors.date && (
                    <p className={errorClass}>{errors.date}</p>
                  )}
                </div>

                <div>
                  <label htmlFor={`${formId}-time`} className={labelClass}>
                    Hora *
                  </label>
                  <select
                    id={`${formId}-time`}
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    className={fieldClass(!!errors.time)}
                  >
                    <option value="" disabled>
                      Selecciona hora
                    </option>
                    <optgroup label="Mediodía">
                      {timeSlots.slice(0, 6).map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Noche">
                      {timeSlots.slice(6).map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  {errors.time && (
                    <p className={errorClass}>{errors.time}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor={`${formId}-guests`} className={labelClass}>
                  Número de personas
                </label>
                <select
                  id={`${formId}-guests`}
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                  className={fieldClass(false)}
                >
                  {guestOptions.map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "persona" : "personas"}
                    </option>
                  ))}
                </select>
                {form.guests > 8 && (
                  <p className="text-amber-500/70 text-xs mt-1">
                    Para grupos grandes te recomendamos llamarnos al +34 910 123 456
                  </p>
                )}
              </div>

              <div>
                <label htmlFor={`${formId}-notes`} className={labelClass}>
                  Notas o peticiones especiales
                </label>
                <textarea
                  id={`${formId}-notes`}
                  name="notes"
                  rows={3}
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Alergias, ocasión especial, mesa preferida..."
                  className={`${fieldClass(false)} resize-none`}
                />
              </div>
            </fieldset>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-terra text-cream text-[11px] uppercase tracking-[0.3em] hover:bg-terra-dark transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {submitting ? (
                  <>
                    <svg
                      className="w-4 h-4 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Confirmando…
                  </>
                ) : (
                  "Confirmar reserva"
                )}
              </button>
              <p className="text-cream/20 text-xs text-center mt-4">
                * Campos obligatorios. Cancelaciones con 24h de antelación sin coste.
              </p>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
