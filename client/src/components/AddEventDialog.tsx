import { useState } from "react";
import { useCreateEvent } from "@/hooks/use-events";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Plus, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertEventSchema } from "@shared/schema";
import { useAdmin } from "@/lib/admin";
import { PasswordDialog } from "@/components/PasswordDialog";

// Extend schema for form handling (dates as strings initially)
const formSchema = insertEventSchema.extend({
  date: z.string().min(1, "Date is required"),
});

type FormData = z.infer<typeof formSchema>;

export function AddEventDialog() {
  const [open, setOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const { isAdmin } = useAdmin();
  const { mutate, isPending } = useCreateEvent();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const handleTriggerClick = (e: React.MouseEvent) => {
    if (!isAdmin) {
      e.preventDefault();
      setPasswordOpen(true);
    }
  };

  const onSubmit = (data: FormData) => {
    mutate({
      ...data,
      date: new Date(data.date), // Convert string back to Date for API
    }, {
      onSuccess: () => {
        setOpen(false);
        reset();
      }
    });
  };

  return (
    <>
      <PasswordDialog
        open={passwordOpen}
        onOpenChange={setPasswordOpen}
        onSuccess={() => setOpen(true)}
      />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            onClick={handleTriggerClick}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 font-semibold gap-2 shadow-lg hover:shadow-xl transition-all"
            data-testid="button-add-event"
          >
            <Plus className="w-4 h-4" />
            Add Event
          </Button>
        </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-white rounded-3xl border-none shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-primary-foreground font-display">Add New Event</DialogTitle>
          <DialogDescription>
            Schedule a new event for the club calendar.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="title">Event Title</Label>
            <Input 
              id="title" 
              placeholder="e.g. Puppy Yoga" 
              className="rounded-xl border-border/50 focus:border-primary focus:ring-primary/20"
              {...register("title")}
            />
            {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Date & Time</Label>
            <Input 
              id="date" 
              type="datetime-local" 
              className="rounded-xl border-border/50"
              {...register("date")}
            />
            {errors.date && <p className="text-red-500 text-sm">{errors.date.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input 
              id="location" 
              placeholder="e.g. Student Center Room 101" 
              className="rounded-xl border-border/50"
              {...register("location")}
            />
            {errors.location && <p className="text-red-500 text-sm">{errors.location.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea 
              id="description" 
              placeholder="What's this event about?" 
              className="rounded-xl border-border/50 min-h-[100px]"
              {...register("description")}
            />
            {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
          </div>

          <div className="pt-4 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="rounded-xl">Cancel</Button>
            <Button 
              type="submit" 
              disabled={isPending}
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl"
            >
              {isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Create Event
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
    </>
  );
}
