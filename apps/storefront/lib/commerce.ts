const MEDUSA_URL = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL ?? "http://localhost:9000";
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY ?? "";

function storeHeaders() {
  return {
    "content-type": "application/json",
    "x-publishable-api-key": PUBLISHABLE_KEY
  };
}

export async function createCheckoutSession(cartId: string) {
  const response = await fetch(`${MEDUSA_URL}/store/carts/${cartId}/payment-sessions`, {
    method: "POST",
    headers: storeHeaders(),
    body: JSON.stringify({ provider_id: "razorpay" })
  });

  if (!response.ok) {
    throw new Error("Unable to initialize payment session");
  }

  return response.json();
}

export type CustomerLoginInput = {
  email: string;
  password: string;
};

export type CustomerRegisterInput = CustomerLoginInput & {
  firstName: string;
  lastName: string;
};

export async function loginCustomer(input: CustomerLoginInput) {
  const response = await fetch(`${MEDUSA_URL}/auth/customer/emailpass`, {
    method: "POST",
    headers: {
      "content-type": "application/json"
    },
    credentials: "include",
    body: JSON.stringify({
      email: input.email,
      password: input.password
    })
  });

  if (!response.ok) {
    throw new Error("Unable to sign in with those customer credentials");
  }

  return response.json();
}

export async function registerCustomer(input: CustomerRegisterInput) {
  const response = await fetch(`${MEDUSA_URL}/store/customers`, {
    method: "POST",
    headers: storeHeaders(),
    credentials: "include",
    body: JSON.stringify({
      email: input.email,
      password: input.password,
      first_name: input.firstName,
      last_name: input.lastName
    })
  });

  if (!response.ok) {
    throw new Error("Unable to create customer account");
  }

  return response.json();
}

export async function getCurrentCustomer() {
  const response = await fetch(`${MEDUSA_URL}/store/customers/me`, {
    headers: {
      "x-publishable-api-key": PUBLISHABLE_KEY
    },
    credentials: "include",
    cache: "no-store"
  });

  if (!response.ok) {
    return null;
  }

  return response.json();
}

export async function getMedusaProducts() {
  const regionId = process.env.NEXT_PUBLIC_MEDUSA_REGION_ID ?? "reg_saffron_india";
  const response = await fetch(`${MEDUSA_URL}/store/products?limit=100&region_id=${regionId}`, {
    headers: {
      "x-publishable-api-key": PUBLISHABLE_KEY
    },
    next: { revalidate: 60 }
  });

  if (!response.ok) {
    throw new Error("Unable to load Medusa products");
  }

  return response.json();
}

export async function getMedusaRegions() {
  const response = await fetch(`${MEDUSA_URL}/store/regions`, {
    headers: {
      "x-publishable-api-key": PUBLISHABLE_KEY
    },
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Unable to load Medusa regions");
  }

  return response.json();
}

export async function createMedusaCart(regionId?: string) {
  const response = await fetch(`${MEDUSA_URL}/store/carts`, {
    method: "POST",
    headers: storeHeaders(),
    body: JSON.stringify(regionId ? { region_id: regionId } : {})
  });

  if (!response.ok) {
    throw new Error("Unable to create Medusa cart");
  }

  return response.json();
}

export async function retrieveMedusaCart(cartId: string) {
  const response = await fetch(`${MEDUSA_URL}/store/carts/${cartId}`, {
    headers: {
      "x-publishable-api-key": PUBLISHABLE_KEY
    },
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Unable to load Medusa cart");
  }

  return response.json();
}

export async function addMedusaLineItem(cartId: string, variantId: string, quantity = 1) {
  const response = await fetch(`${MEDUSA_URL}/store/carts/${cartId}/line-items`, {
    method: "POST",
    headers: storeHeaders(),
    body: JSON.stringify({
      variant_id: variantId,
      quantity
    })
  });

  if (!response.ok) {
    throw new Error("Unable to add item to Medusa cart");
  }

  return response.json();
}

export async function updateMedusaLineItem(cartId: string, lineItemId: string, quantity: number) {
  const response = await fetch(`${MEDUSA_URL}/store/carts/${cartId}/line-items/${lineItemId}`, {
    method: "POST",
    headers: storeHeaders(),
    body: JSON.stringify({ quantity })
  });

  if (!response.ok) {
    throw new Error("Unable to update Medusa line item");
  }

  return response.json();
}

export async function removeMedusaLineItem(cartId: string, lineItemId: string) {
  const response = await fetch(`${MEDUSA_URL}/store/carts/${cartId}/line-items/${lineItemId}`, {
    method: "DELETE",
    headers: {
      "x-publishable-api-key": PUBLISHABLE_KEY
    }
  });

  if (!response.ok) {
    throw new Error("Unable to remove Medusa line item");
  }

  return response.json();
}
