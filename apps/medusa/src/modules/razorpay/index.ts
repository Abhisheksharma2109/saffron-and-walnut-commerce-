import Razorpay from "razorpay";

type RazorpayOptions = {
  key_id?: string;
  key_secret?: string;
  webhook_secret?: string;
};

type PaymentInput = {
  amount: number;
  currency_code: string;
  data?: Record<string, unknown>;
};

export default class RazorpayPaymentProvider {
  static identifier = "razorpay";
  protected options: RazorpayOptions;
  protected client: Razorpay | null;

  constructor(_: unknown, options: RazorpayOptions) {
    this.options = options;
    this.client = options.key_id && options.key_secret
      ? new Razorpay({ key_id: options.key_id, key_secret: options.key_secret })
      : null;
  }

  async initiatePayment(input: PaymentInput) {
    if (!this.client) {
      throw new Error("Razorpay credentials are not configured");
    }

    const order = await this.client.orders.create({
      amount: input.amount,
      currency: input.currency_code.toUpperCase(),
      receipt: String(input.data?.cart_id ?? `sw_${Date.now()}`),
      notes: {
        brand: "Saffron & Walnut"
      }
    });

    return {
      id: order.id,
      data: {
        razorpay_order_id: order.id,
        key_id: this.options.key_id,
        amount: order.amount,
        currency: order.currency
      }
    };
  }

  async authorizePayment(paymentSessionData: Record<string, unknown>) {
    return {
      status: "authorized",
      data: paymentSessionData
    };
  }

  async capturePayment(paymentData: Record<string, unknown>) {
    return paymentData;
  }

  async cancelPayment(paymentData: Record<string, unknown>) {
    return paymentData;
  }

  async deletePayment() {
    return {};
  }

  async getPaymentStatus() {
    return "pending";
  }

  async refundPayment(paymentData: Record<string, unknown>) {
    return paymentData;
  }

  async retrievePayment(paymentData: Record<string, unknown>) {
    return paymentData;
  }

  async updatePayment(_: PaymentInput, paymentSessionData: Record<string, unknown>) {
    return paymentSessionData;
  }
}
