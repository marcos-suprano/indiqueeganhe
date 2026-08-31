"use client";

import { useState } from "react";
import ReferralModal from "./ReferralModal";

export default function ReferralCTA() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-full bg-brand px-8 py-3 text-white font-semibold text-lg hover:bg-brand-dark transition shadow-lg shadow-brand/30"
      >
        Quero indicar
      </button>
      {open && <ReferralModal onClose={() => setOpen(false)} />}
    </>
  );
}
