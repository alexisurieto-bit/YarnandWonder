import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { Check, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContactMessage } from "@/lib/requests.functions";

export function ContactForm() {
  const submit = useServerFn(submitContactMessage);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (result) => {
      if (result.ok) {
        setName("");
        setEmail("");
        setMessage("");
        setSubmitted(true);
      } else {
        setErrorMessage(result.message);
      }
    },
    onError: () => setErrorMessage("Something went wrong. Please check your details and try again."),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    mutation.mutate({ data: { name, email, message, trap } });
  }

  if (submitted) {
    return (
      <div className="flex min-h-[480px] flex-col items-center justify-center rounded-[1.75rem] bg-cream p-8 text-center paper-shadow">
        <span className="flex size-16 items-center justify-center rounded-full bg-sage"><Check className="size-7" /></span>
        <h2 className="mt-6 font-display text-4xl">Your note is with Ivie.</h2>
        <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">Thank you for getting in touch. Your message has been saved for Ivie to read and respond to.</p>
        <Button variant="outline" className="mt-7 rounded-full bg-transparent" onClick={() => setSubmitted(false)}>Send another message</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[1.75rem] bg-cream p-6 paper-shadow sm:p-9">
      <div className="space-y-2">
        <Label htmlFor="contact-name">Your name</Label>
        <Input id="contact-name" required minLength={2} maxLength={100} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} className="h-12 rounded-xl" placeholder="Your full name" />
      </div>
      <div className="mt-5 space-y-2">
        <Label htmlFor="contact-email">Email address</Label>
        <Input id="contact-email" type="email" required maxLength={255} autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="h-12 rounded-xl" placeholder="you@example.com" />
      </div>
      <div className="mt-5 space-y-2">
        <Label htmlFor="contact-message">What’s on your mind?</Label>
        <Textarea id="contact-message" required minLength={10} maxLength={2000} value={message} onChange={(event) => setMessage(event.target.value)} className="min-h-40 rounded-xl" placeholder="Tell Ivie about a piece, a colour idea, a question, or something you’d love to have made…" />
      </div>
      <div className="hidden" aria-hidden="true">
        <Label htmlFor="contact-company">Company</Label>
        <Input id="contact-company" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
      </div>
      {errorMessage ? <p role="alert" className="mt-5 rounded-xl bg-rose p-3 text-sm">{errorMessage}</p> : null}
      <Button type="submit" size="lg" disabled={mutation.isPending} className="mt-6 h-12 w-full rounded-full">
        {mutation.isPending ? "Sending your note…" : "Send to Ivie"}<Send />
      </Button>
      <p className="mt-4 text-center text-xs leading-5 text-muted-foreground">Your message is stored privately and shared with the project owner by email.</p>
    </form>
  );
}
