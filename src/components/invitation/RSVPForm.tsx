"use client";

import { Button } from "@/components/ui/Button";
import { rsvpSchema } from "@/lib/rsvp-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "motion/react";
import { Check, ChevronLeft, ChevronRight, Loader2, Send, Smile, Users, MessageSquare } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import ScrollReveal from "@/components/animation/ScrollReveal";

type Props = {
  slug: string;
  maxGuestCount: number;
};

type FormInput = z.input<typeof rsvpSchema>;
const TOTAL_STEPS = 4;

export default function RSVPForm({ slug, maxGuestCount }: Props) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [direction, setDirection] = useState(1);
  const [currentStep, setCurrentStep] = useState(1);
  const formRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<FormInput>({
    resolver: zodResolver(rsvpSchema) as never,
    defaultValues: {
      slug,
      guestName: "",
      attendance: "HADIR",
      guestCount: 1,
      message: "",
      website: "",
    },
  });

  const attendance = watch("attendance");
  const guestCount = watch("guestCount");

  const nextStep = useCallback(async () => {
    const ok = await trigger();
    if (ok) {
      setDirection(1);
      setCurrentStep((s) => s + 1);
    }
  }, [trigger]);

  const prevStep = useCallback(() => {
    setDirection(-1);
    setCurrentStep((s) => Math.max(1, s - 1));
  }, []);

  const goToStep = useCallback((step: number) => {
    setDirection(step > currentStep ? 1 : -1);
    setCurrentStep(step);
  }, [currentStep]);

  const onSubmit = async (data: FormInput) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, slug }),
      });
      const result = await response.json();
      if (response.ok) {
        setSubmitted(true);
      } else {
        toast.error(result.error || "Gagal mengirim RSVP");
      }
    } catch {
      toast.error("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section id="rsvp" className="relative px-6 py-24 overflow-hidden"
        style={{ background: "rgb(var(--theme-bg-rgb))" }}
      >
        <div className="absolute inset-0 bg-noise-texture opacity-[0.015]" />
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 40% 50% at 50% 50%, rgba(var(--theme-accent-rgb), 0.08), transparent)" }}
        />
        <motion.div
          className="relative z-10 mx-auto max-w-md text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full"
            style={{ background: "rgba(var(--theme-accent-rgb), 0.15)" }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Check className="h-10 w-10" style={{ color: "rgb(var(--theme-accent-rgb))" }} />
          </motion.div>
          <h2
            className="mb-4 font-display text-3xl font-bold"
            style={{ color: "rgb(var(--theme-primary-rgb))" }}
          >
            Terima Kasih!
          </h2>
          <p
            className="leading-relaxed"
            style={{ color: "rgba(var(--theme-primary-rgb), 0.65)" }}
          >
            RSVP Anda telah kami terima. Sampai jumpa di hari bahagia!
          </p>
          {/* Confetti particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{
                left: `${20 + i * 12}%`,
                top: `${30 + (i % 3) * 10}%`,
                background: "rgb(var(--theme-accent-rgb))",
              }}
              animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, delay: i * 0.15, repeat: Infinity }}
            />
          ))}
        </motion.div>
      </section>
    );
  }

  const stepVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <section id="rsvp" className="relative px-6 py-24 overflow-hidden"
      style={{ background: "rgb(var(--theme-bg-rgb))" }}
    >
      <div className="absolute inset-0 bg-noise-texture opacity-[0.015]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(var(--theme-accent-rgb), 0.06) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-md">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="section-title">Konfirmasi Kehadiran</h2>
            <div className="ornament-line mt-4"><div className="deco-dot" /></div>
            <p className="section-subtitle mt-4">Mohon konfirmasi kehadiran Anda</p>
          </div>
        </ScrollReveal>

        {/* Step indicators */}
        <div className="mb-10 flex items-center justify-center gap-2">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToStep(step)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all duration-300"
                style={
                  step === currentStep
                    ? { background: "rgb(var(--theme-accent-rgb))", color: "rgb(var(--theme-primary-rgb))", boxShadow: "0 4px 12px rgba(var(--theme-accent-rgb), 0.3)" }
                    : step < currentStep
                    ? { background: "rgb(var(--theme-primary-rgb))", color: "rgb(var(--theme-bg-rgb))" }
                    : { background: "rgba(var(--theme-primary-rgb), 0.08)", color: "rgba(var(--theme-primary-rgb), 0.4)", border: "1px solid rgba(var(--theme-primary-rgb), 0.15)" }
                }
              >
                {step < currentStep ? (
                  <Check className="h-3.5 w-3.5" />
                ) : step}
              </button>
              {step < TOTAL_STEPS && (
                <div
                  className="h-px w-8"
                  style={{
                    background: step < currentStep ? "rgb(var(--theme-primary-rgb))" : "rgba(var(--theme-primary-rgb), 0.1)",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
          </div>

          <div ref={formRef} className="relative overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait" custom={direction}>
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  custom={direction}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <label
                    className="mb-2 block text-sm font-medium"
                    style={{ color: "rgb(var(--theme-primary-rgb))" }}
                  >
                    Nama Lengkap *
                  </label>
                  <div className="relative">
                    <Smile className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4"
                      style={{ color: "rgba(var(--theme-primary-rgb), 0.3)" }}
                    />
                    <input
                      {...register("guestName")}
                      className="w-full rounded-xl border-2 py-4 pl-11 pr-4 text-sm transition-colors focus:outline-none"
                      style={{
                        borderColor: errors.guestName ? "#ef4444" : "rgba(var(--theme-primary-rgb), 0.15)",
                        background: "white",
                        color: "rgb(var(--theme-primary-rgb))",
                      }}
                      placeholder="Masukkan nama Anda"
                      autoFocus
                    />
                  </div>
                  {errors.guestName && (
                    <p className="mt-2 text-sm text-red-500">{errors.guestName.message}</p>
                  )}
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="mt-6 w-full"
                    style={{ background: "rgb(var(--theme-primary-rgb))", color: "rgb(var(--theme-bg-rgb))" }}
                  >
                    Lanjut <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  custom={direction}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p
                    className="mb-4 block text-sm font-medium"
                    style={{ color: "rgb(var(--theme-primary-rgb))" }}
                  >
                    Kehadiran *
                  </p>
                  <div className="space-y-3">
                    {[
                      { value: "HADIR", label: "Hadir", icon: Check, bg: "from-green-400 to-green-500" },
                      { value: "TIDAK_HADIR", label: "Tidak Hadir", icon: ChevronRight, bg: "from-gray-400 to-gray-500" },
                      { value: "RAGU", label: "Masih Ragu", icon: Smile, bg: "from-amber-400 to-amber-500" },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setValue("attendance", opt.value as "HADIR" | "TIDAK_HADIR" | "RAGU");
                          if (opt.value !== "HADIR") setValue("guestCount", 0);
                        }}
                        className="w-full rounded-xl border-2 p-4 flex items-center gap-4 transition-all duration-200"
                        style={{
                          borderColor: attendance === opt.value ? "rgb(var(--theme-accent-rgb))" : "rgba(var(--theme-primary-rgb), 0.15)",
                          background: attendance === opt.value ? "rgba(var(--theme-accent-rgb), 0.05)" : "white",
                          boxShadow: attendance === opt.value ? "0 0 0 3px rgba(var(--theme-accent-rgb), 0.1)" : "none",
                        }}
                      >
                        <div className={`h-10 w-10 rounded-full bg-gradient-to-br ${opt.bg} flex items-center justify-center`}>
                          <opt.icon className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-medium" style={{ color: "rgb(var(--theme-primary-rgb))" }}>
                          {opt.label}
                        </span>
                        {attendance === opt.value && (
                          <Check className="ml-auto h-5 w-5" style={{ color: "rgb(var(--theme-accent-rgb))" }} />
                        )}
                      </button>
                    ))}
                  </div>
                  {errors.attendance && (
                    <p className="mt-2 text-sm text-red-500">{errors.attendance.message}</p>
                  )}
                  <div className="mt-6 flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={prevStep}
                      className="flex-1"
                    >
                      <ChevronLeft className="mr-1 h-4 w-4" /> Kembali
                    </Button>
                    <Button
                      type="button"
                      onClick={nextStep}
                      className="flex-1"
                      style={{ background: "rgb(var(--theme-primary-rgb))", color: "rgb(var(--theme-bg-rgb))" }}
                    >
                      Lanjut <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  custom={direction}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p
                    className="mb-4 block text-sm font-medium"
                    style={{ color: "rgb(var(--theme-primary-rgb))" }}
                  >
                    Jumlah Tamu {attendance === "HADIR" ? "(termasuk Anda)" : ""}
                  </p>
                  {attendance === "HADIR" ? (
                    <div className="flex items-center justify-center gap-6">
                      <button
                        type="button"
                        onClick={() => setValue("guestCount", Math.max(1, guestCount - 1))}
                        className="h-12 w-12 rounded-full text-2xl font-bold transition hover:scale-105"
                        style={{ background: "rgba(var(--theme-primary-rgb), 0.08)", color: "rgb(var(--theme-primary-rgb))" }}
                      >
                        −
                      </button>
                      <span
                        className="font-display text-5xl font-bold w-16 text-center"
                        style={{ color: "rgb(var(--theme-primary-rgb))" }}
                      >
                        {guestCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => setValue("guestCount", Math.min(maxGuestCount, guestCount + 1))}
                        className="h-12 w-12 rounded-full text-2xl font-bold transition hover:scale-105"
                        style={{ background: "rgba(var(--theme-primary-rgb), 0.08)", color: "rgb(var(--theme-primary-rgb))" }}
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-3"
                      style={{ color: "rgba(var(--theme-primary-rgb), 0.5)" }}
                    >
                      <Users className="h-6 w-6" />
                      <p className="text-sm">Tidak membawa tamu</p>
                    </div>
                  )}
                  {attendance === "HADIR" && (
                    <p className="mt-3 text-center text-xs" style={{ color: "rgba(var(--theme-primary-rgb), 0.35)" }}>
                      Maksimal {maxGuestCount} tamu
                    </p>
                  )}
                  <div className="mt-8 flex gap-3">
                    <Button type="button" variant="outline" onClick={prevStep} className="flex-1">
                      <ChevronLeft className="mr-1 h-4 w-4" /> Kembali
                    </Button>
                    <Button
                      type="button"
                      onClick={nextStep}
                      className="flex-1"
                      style={{ background: "rgb(var(--theme-primary-rgb))", color: "rgb(var(--theme-bg-rgb))" }}
                    >
                      Lanjut <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  custom={direction}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <label
                    className="mb-2 block text-sm font-medium"
                    style={{ color: "rgb(var(--theme-primary-rgb))" }}
                  >
                    Pesan &amp; Ucapan
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 h-4 w-4"
                      style={{ color: "rgba(var(--theme-primary-rgb), 0.3)" }}
                    />
                    <textarea
                      {...register("message")}
                      rows={4}
                      className="w-full resize-none rounded-xl border-2 py-4 pl-11 pr-4 text-sm transition-colors focus:outline-none"
                      style={{
                        borderColor: errors.message ? "#ef4444" : "rgba(var(--theme-primary-rgb), 0.15)",
                        background: "white",
                        color: "rgb(var(--theme-primary-rgb))",
                      }}
                      placeholder="Tulis pesan atau ucapan Anda..."
                    />
                  </div>
                  {errors.message && (
                    <p className="mt-2 text-sm text-red-500">{errors.message.message}</p>
                  )}
                  <div className="mt-6 flex gap-3">
                    <Button type="button" variant="outline" onClick={prevStep} className="flex-1">
                      <ChevronLeft className="mr-1 h-4 w-4" /> Kembali
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1"
                      disabled={isSubmitting}
                      style={{ background: "rgb(var(--theme-primary-rgb))", color: "rgb(var(--theme-bg-rgb))" }}
                    >
                      {isSubmitting ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Mengirim...</>
                      ) : (
                        <><Send className="mr-2 h-4 w-4" /> Kirim RSVP</>
                      )}
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </form>
      </div>
    </section>
  );
}
