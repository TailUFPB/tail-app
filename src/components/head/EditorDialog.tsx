"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useT } from "@/providers/LanguageProvider";
export function EditorDialog({
  open,
  onClose,
  title,
  description,
  wide,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  const t = useT();
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(value) => {
        if (!value) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="head-dialog-overlay" />
        <Dialog.Content
          className={`head-scope head-dialog ${wide ? "wide" : ""}`}
        >
          <Dialog.Title className="head-dialog-title">{title}</Dialog.Title>
          <Dialog.Description className="head-dialog-description">
            {description}
          </Dialog.Description>
          {children}
          <Dialog.Close
            className="head-dialog-close"
            aria-label={t.common.close}
          >
            <X size={18} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
