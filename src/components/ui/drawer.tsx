"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Drawer({ open, onOpenChange, title, children, side = "right" }: { open: boolean; onOpenChange: (v: boolean) => void; title: string; children: ReactNode; side?: "left" | "right" }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className={cn("fixed inset-y-0 z-50 flex w-full max-w-md flex-col border-line bg-base shadow-2xl", side === "right" ? "right-0 border-l" : "left-0 border-r")}
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
            <Dialog.Title className="font-display text-xl uppercase tracking-wide">{title}</Dialog.Title>
            <Dialog.Close className="flex h-10 w-10 items-center justify-center hover:bg-ink/5" aria-label="Fermer"><X className="h-5 w-5" /></Dialog.Close>
          </div>
          <div className="flex-1 overflow-y-auto p-5">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
