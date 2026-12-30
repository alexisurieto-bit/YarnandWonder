import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Minus, Plus, Send, ShoppingBag, Trash2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { formatPrice, getProduct } from "@/data/products";
import { submitOrderRequest } from "@/lib/requests.functions";

export function CartDrawer() {
  const { lines, isOpen, setIsOpen, removeItem, updateQuantity } = useCart();
  const [step, setStep] = useState<"bag" | "request" | "success">("bag");
  const detailedLines = lines.flatMap((line) => {
    const product = getProduct(line.productId);
    return product ? [{ ...line, product }] : [];
  });
  const subtotal = detailedLines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  useEffect(() => {
    if (!isOpen) setStep("bag");
  }, [isOpen]);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="flex w-full flex-col gap-0 bg-cream p-0 sm:max-w-lg">
        <SheetHeader className="border-b p-6 pr-14 text-left">
          <SheetTitle className="font-display text-3xl font-medium">
            {step === "bag" ? "Your little collection" : step === "request" ? "Send your request" : "Request received"}
          </SheetTitle>
          <SheetDescription>
            {step === "success" ? "Thank you for choosing something handmade." : "No payment is taken here. Ivie will arrange the details with you."}
          </SheetDescription>
        </SheetHeader>

        {step === "success" ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-sage"><Check className="size-7" /></span>
            <h3 className="mt-6 font-display text-3xl">Your bag is on its way to Ivie.</h3>
            <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">Your request has been saved. Ivie can now contact you to confirm availability, details and payment personally.</p>
            <Button className="mt-8 rounded-full" onClick={() => setIsOpen(false)}>Continue browsing</Button>
          </div>
        ) : detailedLines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-rose"><ShoppingBag className="size-7" /></span>
            <h3 className="mt-6 font-display text-3xl">Your bag is waiting for a little wonder.</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Explore the collection and choose something that makes you smile.</p>
            <Button asChild className="mt-7 rounded-full">
              <Link to="/creations" onClick={() => setIsOpen(false)}>Explore creations</Link>
            </Button>
          </div>
        ) : step === "request" ? (
          <OrderRequestForm subtotal={subtotal} onBack={() => setStep("bag")} onSuccess={() => setStep("success")} />
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-2">
              {detailedLines.map(({ product, quantity }) => (
                <div key={product.id} className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b py-5">
                  <img src={product.image} alt={product.alt} className="aspect-square size-[88px] rounded-xl object-cover" />
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-xl">{product.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{formatPrice(product.price)}</p>
                      </div>
                      <Button variant="ghost" size="icon-sm" className="shrink-0 rounded-full" onClick={() => removeItem(product.id)} aria-label={`Remove ${product.name} from bag`}>
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                    <div className="mt-3 flex w-fit items-center rounded-full border bg-background">
                      <Button variant="ghost" size="icon-sm" className="rounded-full" onClick={() => updateQuantity(product.id, quantity - 1)} aria-label={`Decrease ${product.name} quantity`}><Minus /></Button>
                      <span className="w-7 text-center text-sm" aria-label={`Quantity ${quantity}`}>{quantity}</span>
                      <Button variant="ghost" size="icon-sm" className="rounded-full" disabled={quantity >= 10} onClick={() => updateQuantity(product.id, quantity + 1)} aria-label={`Increase ${product.name} quantity`}><Plus /></Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t bg-blue p-6">
              <div className="flex items-center justify-between font-display text-2xl">
                <span>Estimated total</span><span>{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">Availability and final details are confirmed personally before any payment is arranged.</p>
              <Button size="lg" className="mt-5 h-12 w-full rounded-full" onClick={() => setStep("request")}>Continue to order request</Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function OrderRequestForm({ subtotal, onBack, onSuccess }: { subtotal: number; onBack: () => void; onSuccess: () => void }) {
  const { lines, clearCart } = useCart();
  const submit = useServerFn(submitOrderRequest);
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [trap, setTrap] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (result) => {
      if (result.ok) {
        clearCart();
        onSuccess();
      } else {
        setErrorMessage(result.message);
      }
    },
    onError: () => setErrorMessage("Something went wrong. Please check your details and try again."),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    mutation.mutate({
      data: {
        customerName,
        email,
        phone,
        notes,
        trap,
        items: lines.map(({ productId, quantity }) => ({ productId, quantity })),
      },
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
      <div className="flex-1 space-y-5 overflow-y-auto p-6">
        <button type="button" onClick={onBack} className="flex cursor-pointer items-center gap-2 text-sm font-medium hover:underline hover:underline-offset-4"><ArrowLeft className="size-4" /> Back to bag</button>
        <div className="rounded-2xl bg-sage p-4 text-sm">
          <div className="flex justify-between gap-4"><span>Estimated total</span><strong>{formatPrice(subtotal)}</strong></div>
          <p className="mt-1 text-xs text-muted-foreground">This is a request, not a payment.</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="order-name">Your name</Label>
          <Input id="order-name" required minLength={2} maxLength={100} autoComplete="name" value={customerName} onChange={(event) => setCustomerName(event.target.value)} className="h-12 rounded-xl bg-background" placeholder="Your full name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="order-email">Email address</Label>
          <Input id="order-email" type="email" required maxLength={255} autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="h-12 rounded-xl bg-background" placeholder="you@example.com" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="order-phone">Phone <span className="font-normal text-muted-foreground">(optional)</span></Label>
          <Input id="order-phone" type="tel" maxLength={40} autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className="h-12 rounded-xl bg-background" placeholder="Your phone number" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="order-notes">Order notes <span className="font-normal text-muted-foreground">(optional)</span></Label>
          <Textarea id="order-notes" maxLength={1500} value={notes} onChange={(event) => setNotes(event.target.value)} className="min-h-28 rounded-xl bg-background" placeholder="Colours, sizing, gift notes or anything else Ivie should know…" />
        </div>
        <div className="hidden" aria-hidden="true">
          <Label htmlFor="order-company">Company</Label>
          <Input id="order-company" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
        </div>
        {errorMessage ? <p role="alert" className="rounded-xl bg-rose p-3 text-sm">{errorMessage}</p> : null}
      </div>
      <div className="border-t bg-blue p-6">
        <Button type="submit" size="lg" disabled={mutation.isPending} className="h-12 w-full rounded-full">
          {mutation.isPending ? "Sending your request…" : "Send order request"}<Send />
        </Button>
        <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">By sending, you’re asking Ivie to contact you about this order. No charge is made.</p>
      </div>
    </form>
  );
}
