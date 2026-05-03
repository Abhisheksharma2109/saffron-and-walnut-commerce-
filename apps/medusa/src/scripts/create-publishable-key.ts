import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";

export default async function createPublishableKey({ container }: { container: any }) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const apiKeyModule = container.resolve(Modules.API_KEY);
  const salesChannelModule = container.resolve(Modules.SALES_CHANNEL);

  const existingKeys = await apiKeyModule.listApiKeys({ title: "Local Storefront Key" });
  if (existingKeys.length > 0) {
    logger.info(`Existing publishable key token: ${existingKeys[0].token}`);
    return;
  }

  const [salesChannel] = await salesChannelModule.listSalesChannels({ name: "Default Sales Channel" });
  const createdKey = await apiKeyModule.createApiKeys({
    title: "Local Storefront Key",
    type: "publishable",
    created_by: "local-dev"
  });

  await apiKeyModule.addSalesChannels(createdKey.id, [salesChannel.id]);
  logger.info(`Created publishable key token: ${createdKey.token}`);
}
