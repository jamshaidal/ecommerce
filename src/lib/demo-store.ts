import { generateCatalogProducts } from "@/lib/catalog-generator";
import { OrderRecord, ProductRecord } from "@/types";

type DemoStore = {
  version: string;
  products: ProductRecord[];
  orders: OrderRecord[];
};

const DEMO_STORE_VERSION = "2026-04-01-v4";

const globalStore = globalThis as typeof globalThis & {
  __studioDemoStore?: DemoStore;
};

function getStore() {
  if (!globalStore.__studioDemoStore || globalStore.__studioDemoStore.version !== DEMO_STORE_VERSION) {
    globalStore.__studioDemoStore = {
      version: DEMO_STORE_VERSION,
      products: generateCatalogProducts(),
      orders: [],
    };
  }

  return globalStore.__studioDemoStore;
}

export function getDemoProducts() {
  return getStore().products;
}

export function getDemoProductById(id: string) {
  return getStore().products.find((product) => product._id === id) ?? null;
}

export function getDemoProductBySlug(slug: string) {
  return getStore().products.find((product) => product.slug === slug) ?? null;
}

export function createDemoProduct(product: ProductRecord) {
  getStore().products.unshift(product);
  return product;
}

export function updateDemoProduct(id: string, nextProduct: Partial<ProductRecord>) {
  const store = getStore();
  const index = store.products.findIndex((product) => product._id === id);

  if (index === -1) {
    return null;
  }

  store.products[index] = {
    ...store.products[index],
    ...nextProduct,
  };

  return store.products[index];
}

export function deleteDemoProduct(id: string) {
  const store = getStore();
  const index = store.products.findIndex((product) => product._id === id);

  if (index === -1) {
    return false;
  }

  store.products.splice(index, 1);
  return true;
}

export function getDemoOrders() {
  return getStore().orders;
}

export function createDemoOrder(order: OrderRecord) {
  getStore().orders.unshift(order);
  return order;
}

export function updateDemoOrder(id: string, nextOrder: Partial<OrderRecord>) {
  const store = getStore();
  const index = store.orders.findIndex((order) => order._id === id);

  if (index === -1) {
    return null;
  }

  store.orders[index] = {
    ...store.orders[index],
    ...nextOrder,
  };

  return store.orders[index];
}
