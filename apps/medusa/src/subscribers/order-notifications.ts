import type { SubscriberArgs, SubscriberConfig } from "@medusajs/framework";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";
import {
  buildBusinessEmail,
  buildCustomerEmail,
  sendEmail,
  sendWhatsappConfirmation,
  type OrderPayload
} from "../lib/order-notifications";

type OrderCreatedEvent = {
  order?: OrderPayload;
};

export default async function orderNotifications({ event, container }: SubscriberArgs<OrderCreatedEvent>) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const order = event.data.order;

  if (!order?.id) {
    logger.warn("Order notification skipped: missing order payload");
    return;
  }

  const businessEmail = process.env.BUSINESS_ORDER_EMAIL;
  const customerEmail = buildCustomerEmail(order);

  const results = await Promise.allSettled([
    businessEmail ? sendEmail(buildBusinessEmail(order, businessEmail)) : Promise.resolve(),
    customerEmail ? sendEmail(customerEmail) : Promise.resolve(),
    sendWhatsappConfirmation(order)
  ]);

  for (const result of results) {
    if (result.status === "rejected") {
      logger.error(`Order notification failed for ${order.id}: ${result.reason?.message ?? result.reason}`);
    }
  }
}

export const config: SubscriberConfig = {
  event: "order.created",
  context: {
    subscriberId: "saffron-walnut-order-notifications"
  }
};
