"use client";

import React, { useState } from "react";
import type { SaasInvitation } from "@/types/saas";
import ThemeRenderer from "./ThemeRenderer";

export default function PublicInvitationClient({
  initialInvitation,
  guestName,
  guestToken,
}: {
  initialInvitation: SaasInvitation;
  guestName: string;
  guestToken?: string;
}) {
  const [invitation, setInvitation] = useState(initialInvitation);

  return (
    <ThemeRenderer
      invitation={invitation}
      guestName={guestName}
      guestToken={guestToken}
      onRsvpSuccess={(updated) => setInvitation(updated)}
    />
  );
}
