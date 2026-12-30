import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { getProduct } from "@/data/products";
import { contactInputSchema, orderRequestInputSchema } from "@/lib/request-schemas";

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator(contactInputSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: submission, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ name: data.name, email: data.email, message: data.message })
      .select("id")
      .single();

    if (error || !submission) {
      console.error("Could not save contact submission", error?.message ?? "No submission returned");
      return { ok: false as const, message: "Your message could not be saved. Please try again." };
    }

    if (data.trap) return { ok: true as const, id: submission.id };

    await notifyOwner(
      {
        subject: "New Yarn & Wonder contact message",
        text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `contact-${submission.id}`,
      },
    );

    return { ok: true as const, id: submission.id };
  });

export const submitOrderRequest = createServerFn({ method: "POST" })
  .inputValidator(orderRequestInputSchema)
  .handler(async ({ data }) => {
    const uniqueProductIds = new Set(data.items.map((item) => item.productId));
    if (uniqueProductIds.size !== data.items.length) {
      return { ok: false as const, message: "Please remove duplicate items and try again." };
    }

    const items = data.items.map((item) => {
      const product = getProduct(item.productId);
      if (!product) return null;
      return {
        id: product.id,
        name: product.name,
        quantity: item.quantity,
        unitPrice: product.price,
      };
    });

    if (items.some((item) => item === null)) {
      return { ok: false as const, message: "One of these items is no longer available." };
    }

    const validItems = items.filter((item): item is NonNullable<typeof item> => item !== null);
    const total = validItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: request, error } = await supabaseAdmin
      .from("order_requests")
      .insert({
        customer_name: data.customerName,
        email: data.email,
        phone: data.phone || null,
        notes: data.notes || null,
        items: validItems,
      })
      .select("id")
      .single();

    if (error || !request) {
      console.error("Could not save order request", error?.message ?? "No request returned");
      return { ok: false as const, message: "Your request could not be saved. Please try again." };
    }

    if (data.trap) return { ok: true as const, id: request.id };

    const itemLines = validItems
      .map(
        (item) =>
          `${item.name} × ${item.quantity} — $${((item.unitPrice * item.quantity) / 100).toFixed(2)}`,
      )
      .join("\n");

    await notifyOwner(
      {
        subject: "New Yarn & Wonder order request",
        text: `Customer: ${data.customerName}\nEmail: ${data.email}\nPhone: ${data.phone || "Not provided"}\n\n${itemLines}\n\nEstimated total: $${(total / 100).toFixed(2)}\n\nNotes: ${data.notes || "None"}`,
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `order-${request.id}`,
      },
    );

    return { ok: true as const, id: request.id };
  });
