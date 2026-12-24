"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { ContactDrawer } from "./ContactDrawer";

interface ContactContextValue {
  isOpen: boolean;
  openContact: () => void;
  closeContact: () => void;
}

const ContactContext = createContext<ContactContextValue | null>(null);

export function ContactProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openContact = useCallback(() => setIsOpen(true), []);
  const closeContact = useCallback(() => setIsOpen(false), []);

  return (
    <ContactContext.Provider value={{ isOpen, openContact, closeContact }}>
      {children}
      <ContactDrawer isOpen={isOpen} onClose={closeContact} />
    </ContactContext.Provider>
  );
}

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) {
    throw new Error("useContact must be used within ContactProvider");
  }
  return ctx;
}

export function SayHelloButton({
  className = "",
  label = "say hello",
}: {
  className?: string;
  label?: string;
}) {
  const { openContact } = useContact();
  return (
    <button
      type='button'
      onClick={openContact}
      className={`cursor-pointer lowercase ${className}`}>
      {label}
    </button>
  );
}
