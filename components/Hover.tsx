import { ReactNode } from "react";
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import Button from "./Button";

interface HoverProps {
  text: string;
  children: ReactNode;
  buttonText?: string;
  buttonHref?: string;
}

export default function Hover({ text, children, buttonText, buttonHref }: HoverProps) {
  return (
    <HoverCardPrimitive.Root openDelay={200}>
      <HoverCardPrimitive.Trigger className="cursor-help underline !text-black">
        {children}
      </HoverCardPrimitive.Trigger>
      <HoverCardPrimitive.Portal>
        <HoverCardPrimitive.Content
          className="z-50 w-64 rounded-2xl border border-gray-200 bg-white p-4 shadow-md outline-none text-sm text-gray-700"
          sideOffset={5}
        >
          <div className="flex flex-col gap-3">
            <p>{text}</p>
            {buttonText && buttonHref && (
              <Button
                hierarchy="secondary"
                text={buttonText}
                href={buttonHref}
                targetblank
                isIcon
                icon='arrow-up-right-from-square'
              />
            )}
          </div>
          <HoverCardPrimitive.Arrow className="fill-white" />
        </HoverCardPrimitive.Content>
      </HoverCardPrimitive.Portal>
    </HoverCardPrimitive.Root>
  );
}