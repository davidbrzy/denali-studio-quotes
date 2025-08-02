import React, { ReactNode } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem as BaseAccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface AccordionSectionProps {
  children: ReactNode;
  className?: string;
}

interface AccordionItemProps {
  title: string;
  children: ReactNode;
}

export function AccordionSection({ children, className = "w-full accordion" }: AccordionSectionProps) {
  return (
    <Accordion type="single" collapsible className={className}>
      {children}
    </Accordion>
  )
}

export function AccordionItem({ title, children }: AccordionItemProps) {
  return (
    <BaseAccordionItem value={title}>
      <AccordionTrigger className="font-sans text-black text-base leading-relaxed cursor-pointer">
        <p className="text-base leading-relaxed">{title}</p>
      </AccordionTrigger>
      <AccordionContent className="font-sans text-black text-base leading-relaxed">
        <div className="text-base leading-relaxed">
          {children}
        </div>
      </AccordionContent>
    </BaseAccordionItem>
  )
}