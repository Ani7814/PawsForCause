import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Mail, Phone, PawPrint } from "lucide-react";

interface ContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CONTACT_EMAIL = "hello@pawsforacause.club";
export const CONTACT_PHONE = "(555) 123-PAWS";

export function ContactDialog({ open, onOpenChange }: ContactDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[420px] bg-white rounded-3xl border-none shadow-2xl">
        <DialogHeader>
          <div className="bg-primary/20 w-12 h-12 rounded-full flex items-center justify-center mb-2">
            <PawPrint className="w-5 h-5 text-primary-foreground" />
          </div>
          <DialogTitle className="text-2xl font-bold text-primary-foreground font-display">
            Get in Touch
          </DialogTitle>
          <DialogDescription>
            We'd love to hear from you! Reach out anytime.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 mt-2">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="flex items-center gap-4 p-4 rounded-2xl bg-primary/10 hover:bg-primary/20 transition-colors group"
            data-testid="link-contact-email"
          >
            <div className="bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <Mail className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/70">
                Email
              </p>
              <p className="font-bold text-primary-foreground truncate" data-testid="text-contact-email">
                {CONTACT_EMAIL}
              </p>
            </div>
          </a>

          <a
            href={`tel:${CONTACT_PHONE.replace(/[^0-9+]/g, "")}`}
            className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/30 hover:bg-secondary/50 transition-colors group"
            data-testid="link-contact-phone"
          >
            <div className="bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <Phone className="w-5 h-5 text-secondary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary-foreground/80">
                Phone
              </p>
              <p className="font-bold text-primary-foreground" data-testid="text-contact-phone">
                {CONTACT_PHONE}
              </p>
            </div>
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
