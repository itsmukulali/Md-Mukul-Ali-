import React from "react";
import { Contact } from "../components/Contact";

interface FreeAuditPageProps {
  DATA: any;
  setShowThankYou: (show: boolean) => void;
}

export default function FreeAuditPage({ DATA, setShowThankYou }: FreeAuditPageProps) {
  return (
    <div className="pt-20 min-h-screen">
      <Contact DATA={DATA} setShowThankYou={setShowThankYou} />
    </div>
  );
}
