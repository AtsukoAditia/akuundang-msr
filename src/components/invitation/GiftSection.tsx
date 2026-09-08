"use client";

import { BankAccount, GiftConfig } from "@/types/invitation";
import { Check, Copy, Gift } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import ScrollReveal from "@/components/animation/ScrollReveal";
import StaggerChildren, { StaggerItem } from "@/components/animation/StaggerChildren";

interface Props {
  gift: GiftConfig;
}

function AccountCard({ acc }: { acc: BankAccount }) {
  const [copied, setCopied] = useState(false);

  const copyAccount = async () => {
    await navigator.clipboard.writeText(acc.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <StaggerItem>
      <motion.div
        className="group flex items-center justify-between rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300"
        style={{
          background: "rgba(255, 255, 255, 0.92)",
          border: "1px solid rgba(var(--theme-accent-rgb), 0.12)",
        }}
        whileHover={{ y: -2 }}
      >
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full transition-colors"
            style={{ background: "rgba(var(--theme-primary-rgb), 0.05)" }}
          >
            <Gift className="h-5 w-5" style={{ color: "rgb(var(--theme-accent-rgb))" }} />
          </div>
          <div>
            <p className="font-display font-bold" style={{ color: "rgb(var(--theme-primary-rgb))" }}>
              {acc.bankName}
            </p>
            <p className="font-mono text-sm tracking-wide" style={{ color: "rgba(var(--theme-primary-rgb), 0.7)" }}>
              {acc.accountNumber}
            </p>
            <p className="text-xs mt-0.5" style={{ color: "rgba(var(--theme-primary-rgb), 0.4)" }}>
              a.n. {acc.accountName}
            </p>
          </div>
        </div>
        <motion.button
          type="button"
          onClick={copyAccount}
          className="flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition hover:scale-105"
          whileTap={{ scale: 0.95 }}
          style={{
            background: "rgb(var(--theme-primary-rgb))",
            color: "rgb(var(--theme-bg-rgb))",
          }}
          aria-label={`Salin nomor rekening ${acc.bankName}`}
        >
          {copied ? (
            <><Check className="h-3 w-3" /> Tersalin</>
          ) : (
            <><Copy className="h-3 w-3" /> Salin</>
          )}
        </motion.button>
      </motion.div>
    </StaggerItem>
  );
}

export default function GiftSection({ gift }: Props) {
  if (!gift.enabled || !gift.bankAccounts?.length) return null;

  return (
    <section id="gift" className="relative px-6 py-24 overflow-hidden"
      style={{ background: "rgb(var(--theme-bg-rgb))" }}
    >
      <div className="absolute inset-0 bg-noise-texture opacity-[0.015]" />

      <div className="relative z-10 mx-auto max-w-2xl">
        <ScrollReveal>
          <div className="text-center mb-12">
            {/* Animated gift icon */}
            <motion.div
              className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full"
              style={{ background: "rgba(var(--theme-accent-rgb), 0.10)" }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Gift className="h-8 w-8" style={{ color: "rgb(var(--theme-accent-rgb))" }} />
            </motion.div>
            <h2 className="section-title">Amplop Digital</h2>
            <p className="section-subtitle mt-3">
              Kehadiran Anda adalah hadiah terbaik. Jika berkenan memberi tanda kasih:
            </p>
          </div>
        </ScrollReveal>

        <StaggerChildren className="space-y-4" stagger={0.1}>
          {gift.bankAccounts!.map((acc) => (
            <AccountCard key={acc.bankName} acc={acc} />
          ))}
        </StaggerChildren>

        {gift.shippingAddress && (
          <ScrollReveal delay={0.3}>
            <div className="mt-8 rounded-2xl border p-5 text-center"
              style={{
                borderColor: "rgba(var(--theme-accent-rgb), 0.15)",
                background: "rgba(255, 255, 255, 0.5)",
              }}
            >
              <Gift className="mx-auto mb-2 h-5 w-5" style={{ color: "rgba(var(--theme-accent-rgb), 0.4)" }} />
              <p className="text-sm" style={{ color: "rgba(var(--theme-primary-rgb), 0.65)" }}>
                {gift.shippingAddress}
              </p>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
