import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";

export default async function seed({ container }: { container: any }) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const productModule = container.resolve(Modules.PRODUCT);

  logger.info("Seeding Saffron & Walnut products");

  const existing = await productModule.listProducts({ handle: "kashmiri-mamra-almonds" });
  if (existing.length > 0) {
    logger.info("Seed products already exist");
    return;
  }

  await productModule.createProducts([
    {
      title: "Kashmiri Mamra Almonds",
      handle: "kashmiri-mamra-almonds",
      description: "Oil-rich Mamra almonds grown in limited quantities using traditional Kashmiri cultivation methods.",
      status: "published",
      options: [{ title: "Weight", values: ["250g", "500g", "1kg"] }],
      variants: [
        {
          title: "250g",
          sku: "SW-MAMRA-250",
          manage_inventory: true,
          options: { Weight: "250g" }
        }
      ]
    },
    {
      title: "Heritage Saffron Vials",
      handle: "heritage-saffron-vials",
      description: "Grade A++ Mogra saffron threads, hand-picked and air-dried.",
      status: "published",
      options: [{ title: "Weight", values: ["10g"] }],
      variants: [
        {
          title: "10g",
          sku: "SW-SAFFRON-10",
          manage_inventory: true,
          options: { Weight: "10g" }
        }
      ]
    }
  ]);

  logger.info("Seed complete");
}
