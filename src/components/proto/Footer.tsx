import { Mail, Phone } from "lucide-react";
import { FOOTER, PHONE } from "@/data/fw65";
import { Todo } from "./ui";

export function Footer() {
  return (
    <footer className="mt-8 bg-ink px-4 pb-8 pt-6 text-sm text-white/80">
      <p className="font-bold text-white">{FOOTER.company}</p>
      <p className="text-xs">{FOOTER.badge}</p>
      <div className="mt-4 space-y-1">
        <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex h-11 items-center gap-2 font-semibold text-primary">
          <Phone className="h-4 w-4" /> {PHONE} <span className="font-normal text-white/70">· {FOOTER.phoneNote}</span>
        </a>
        <a href={`mailto:${FOOTER.email}`} className="flex h-11 items-center gap-2 text-white"><Mail className="h-4 w-4" /> {FOOTER.email}</a>
        <p>Program: <Todo>{FOOTER.hours}</Todo></p>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-3">
        {FOOTER.links.map((l) => (
          <li key={l.label}><a href={l.url} className="flex h-11 items-center underline-offset-4 hover:underline">{l.label}</a></li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-white/60">Reg. Com.: {FOOTER.regCom} · CUI: {FOOTER.cui}</p>
      <p className="text-xs text-white/60">{FOOTER.address}</p>
    </footer>
  );
}
