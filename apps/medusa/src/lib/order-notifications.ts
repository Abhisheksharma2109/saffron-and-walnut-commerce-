type OrderLine = {
  title?: string;
  quantity?: number;
  unit_price?: number;
  total?: number;
};

type OrderPayload = {
  id?: string;
  display_id?: number;
  email?: string;
  total?: number;
  currency_code?: string;
  items?: OrderLine[];
  shipping_address?: {
    first_name?: string;
    last_name?: string;
    phone?: string;
    address_1?: string;
    city?: string;
    province?: string;
    postal_code?: string;
    country_code?: string;
  };
};

type MailInput = {
  to: string;
  subject: string;
  html: string;
  text: string;
};

function money(amount?: number, currency = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency.toUpperCase(),
    maximumFractionDigits: 0
  }).format((amount ?? 0) / 100);
}

function customerName(order: OrderPayload) {
  const first = order.shipping_address?.first_name ?? "";
  const last = order.shipping_address?.last_name ?? "";
  return `${first} ${last}`.trim() || "there";
}

function orderNumber(order: OrderPayload) {
  return order.display_id ? `#${order.display_id}` : order.id ?? "new order";
}

function lineSummary(order: OrderPayload) {
  const items = order.items ?? [];
  if (items.length === 0) {
    return "Order items will appear in Medusa Admin.";
  }

  return items
    .map((item) => `${item.quantity ?? 1} x ${item.title ?? "Item"} - ${money(item.total ?? item.unit_price, order.currency_code)}`)
    .join("\n");
}

function htmlLines(order: OrderPayload) {
  const items = order.items ?? [];
  if (items.length === 0) {
    return "<li>Order items will appear in Medusa Admin.</li>";
  }

  return items
    .map((item) => `<li>${item.quantity ?? 1} x ${item.title ?? "Item"} - ${money(item.total ?? item.unit_price, order.currency_code)}</li>`)
    .join("");
}

export function buildCustomerEmail(order: OrderPayload): MailInput | null {
  if (!order.email) {
    return null;
  }

  const number = orderNumber(order);
  const total = money(order.total, order.currency_code);
  const text = [
    `Hi ${customerName(order)},`,
    "",
    `Your Saffron & Walnut order ${number} is confirmed.`,
    `Total: ${total}`,
    "",
    lineSummary(order),
    "",
    "We will share tracking once your order is dispatched.",
    "Thank you for shopping with Saffron & Walnut."
  ].join("\n");

  return {
    to: order.email,
    subject: `Order ${number} confirmed - Saffron & Walnut`,
    text,
    html: `
      <p>Hi ${customerName(order)},</p>
      <p>Your Saffron & Walnut order <strong>${number}</strong> is confirmed.</p>
      <p><strong>Total:</strong> ${total}</p>
      <ul>${htmlLines(order)}</ul>
      <p>We will share tracking once your order is dispatched.</p>
      <p>Thank you for shopping with Saffron & Walnut.</p>
    `
  };
}

export function buildBusinessEmail(order: OrderPayload, to: string): MailInput {
  const number = orderNumber(order);
  const address = order.shipping_address;
  const text = [
    `New Saffron & Walnut order ${number}`,
    `Customer: ${customerName(order)} <${order.email ?? "no email"}>`,
    `Phone: ${address?.phone ?? "not provided"}`,
    `Total: ${money(order.total, order.currency_code)}`,
    "",
    "Items:",
    lineSummary(order),
    "",
    "Ship to:",
    [address?.address_1, address?.city, address?.province, address?.postal_code, address?.country_code]
      .filter(Boolean)
      .join(", ")
  ].join("\n");

  return {
    to,
    subject: `New order ${number} - Saffron & Walnut`,
    text,
    html: `
      <h2>New Saffron & Walnut order ${number}</h2>
      <p><strong>Customer:</strong> ${customerName(order)} &lt;${order.email ?? "no email"}&gt;</p>
      <p><strong>Phone:</strong> ${address?.phone ?? "not provided"}</p>
      <p><strong>Total:</strong> ${money(order.total, order.currency_code)}</p>
      <h3>Items</h3>
      <ul>${htmlLines(order)}</ul>
      <h3>Ship to</h3>
      <p>${[address?.address_1, address?.city, address?.province, address?.postal_code, address?.country_code].filter(Boolean).join(", ")}</p>
    `
  };
}

export async function sendEmail(input: MailInput) {
  const provider = process.env.EMAIL_PROVIDER ?? "log";
  const from = process.env.EMAIL_FROM ?? "Saffron & Walnut <orders@saffronandwalnut.com>";

  if (provider === "log") {
    console.info(`[email:log] to=${input.to} subject=${input.subject}`);
    return;
  }

  if (provider === "resend") {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error("RESEND_API_KEY is missing");
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json"
      },
      body: JSON.stringify({
        from,
        to: input.to,
        subject: input.subject,
        html: input.html,
        text: input.text
      })
    });

    if (!response.ok) {
      throw new Error(`Resend email failed: ${await response.text()}`);
    }
    return;
  }

  if (provider === "sendgrid") {
    const apiKey = process.env.SENDGRID_API_KEY;
    if (!apiKey) {
      throw new Error("SENDGRID_API_KEY is missing");
    }

    const fromEmail = process.env.SENDGRID_FROM_EMAIL ?? "orders@saffronandwalnut.com";
    const fromName = process.env.SENDGRID_FROM_NAME ?? "Saffron & Walnut";
    const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json"
      },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: input.to }] }],
        from: { email: fromEmail, name: fromName },
        subject: input.subject,
        content: [
          { type: "text/plain", value: input.text },
          { type: "text/html", value: input.html }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`SendGrid email failed: ${await response.text()}`);
    }
    return;
  }

  throw new Error(`Unsupported EMAIL_PROVIDER: ${provider}`);
}

export function buildWhatsappMessage(order: OrderPayload) {
  return {
    name: process.env.WHATSAPP_TEMPLATE_NAME ?? "order_confirmed",
    language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE ?? "en" },
    components: [
      {
        type: "body",
        parameters: [
          { type: "text", text: customerName(order) },
          { type: "text", text: orderNumber(order) },
          { type: "text", text: money(order.total, order.currency_code) }
        ]
      }
    ]
  };
}

export async function sendWhatsappConfirmation(order: OrderPayload) {
  const phone = order.shipping_address?.phone;
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!phone) {
    console.info(`[whatsapp:skip] order=${order.id} reason=missing-phone`);
    return;
  }

  if (!token || !phoneNumberId) {
    console.info(`[whatsapp:log] to=${phone} order=${orderNumber(order)} total=${money(order.total, order.currency_code)}`);
    return;
  }

  const response = await fetch(`https://graph.facebook.com/v19.0/${phoneNumberId}/messages`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${token}`,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: phone.replace(/[^\d]/g, ""),
      type: "template",
      template: buildWhatsappMessage(order)
    })
  });

  if (!response.ok) {
    throw new Error(`WhatsApp confirmation failed: ${await response.text()}`);
  }
}

export type { OrderPayload };
