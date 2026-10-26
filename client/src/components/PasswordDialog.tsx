import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock } from "lucide-react";
import { useAdmin } from "@/lib/admin";

interface PasswordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function PasswordDialog({ open, onOpenChange, onSuccess }: PasswordDialogProps) {
  const { unlock } = useAdmin();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (unlock(password)) {
      setPassword("");
      setError("");
      onOpenChange(false);
      onSuccess?.();
    } else {
      setError("Incorrect password. Please try again.");
    }
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setPassword("");
      setError("");
    }
    onOpenChange(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[400px] bg-white rounded-3xl border-none shadow-2xl">
        <DialogHeader>
          <div className="bg-secondary/30 w-12 h-12 rounded-full flex items-center justify-center mb-2">
            <Lock className="w-5 h-5 text-secondary-foreground" />
          </div>
          <DialogTitle className="text-2xl font-bold text-primary-foreground font-display">
            Admin Access Required
          </DialogTitle>
          <DialogDescription>
            Enter the admin password to manage events.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-2">
            <Label htmlFor="admin-password">Password</Label>
            <Input
              id="admin-password"
              type="password"
              autoFocus
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError("");
              }}
              className="rounded-xl border-border/50"
              placeholder="Enter password"
              data-testid="input-admin-password"
            />
            {error && (
              <p className="text-red-500 text-sm" data-testid="text-password-error">
                {error}
              </p>
            )}
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              className="rounded-xl"
              data-testid="button-password-cancel"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl"
              data-testid="button-password-submit"
            >
              Unlock
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
