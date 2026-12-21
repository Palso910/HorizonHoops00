"use client";
import * as React from "react";
import * as A from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export const Accordion = A.Root;

export const AccordionItem = React.forwardRef<React.ElementRef<typeof A.Item>, React.ComponentPropsWithoutRef<typeof A.Item>>(
  ({ className, ...p }, ref) => <A.Item ref={ref} className={cn("border-b border-line", className)} {...p} />
);
AccordionItem.displayName = "AccordionItem";

export const AccordionTrigger = React.forwardRef<React.ElementRef<typeof A.Trigger>, React.ComponentPropsWithoutRef<typeof A.Trigger>>(
  ({ className, children, ...p }, ref) => (
    <A.Header>
      <A.Trigger
        ref={ref}
        className={cn("group flex w-full items-center justify-between py-4 text-left text-[12px] font-semibold uppercase tracking-wider2", className)}
        {...p}
      >
        {children}
        <Plus className="h-4 w-4 transition-transform group-data-[state=open]:rotate-45" aria-hidden />
      </A.Trigger>
    </A.Header>
  )
);
AccordionTrigger.displayName = "AccordionTrigger";

export const AccordionContent = React.forwardRef<React.ElementRef<typeof A.Content>, React.ComponentPropsWithoutRef<typeof A.Content>>(
  ({ className, children, ...p }, ref) => (
    <A.Content ref={ref} className="overflow-hidden text-sm text-muted data-[state=closed]:hidden" {...p}>
      <div className={cn("pb-5", className)}>{children}</div>
    </A.Content>
  )
);
AccordionContent.displayName = "AccordionContent";
