import { InventoryItem } from '../types/inventory';

export const DEMO_USER_ID = 'demo-admin';
export const DEMO_EMAIL = 'admin@warehouse.demo';
export const DEMO_PASSWORD = 'Demo123!';

export function isDemoAccount(userId: string | undefined) {
  return userId === DEMO_USER_ID;
}

const products = [
  { id: 'P001', category: 'Electronics', price: 129.99 },
  { id: 'P002', category: 'Clothing', price: 49.95 },
  { id: 'P003', category: 'Food', price: 18.75 },
  { id: 'P004', category: 'Home', price: 89.50 },
  { id: 'P005', category: 'Electronics', price: 219.00 },
];

const stores = ['S001', 'S002', 'S003'];
const regions = ['North', 'South', 'East'];

export function getDemoInventory(): InventoryItem[] {
  const items: InventoryItem[] = [];
  const today = new Date();

  for (let day = 29; day >= 0; day -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - day);
    const dateString = date.toISOString().split('T')[0];

    products.forEach((product, productIndex) => {
      stores.forEach((store, storeIndex) => {
        const position = productIndex * 3 + storeIndex;
        const trendFactor = 0.82 + (29 - day) * 0.012;
        const weekday = date.getDay();
        const weekendFactor = weekday === 0 || weekday === 6 ? 1.16 : 0.93 + (weekday % 3) * 0.06;
        const promotionFactor = day % 11 === 0 ? 1.24 : 1;
        const variationFactor = 1 + 0.11 * Math.sin((position + day) * 0.67);
        const weekdayFactor = trendFactor * weekendFactor * promotionFactor * variationFactor;
        const unitsSold = Math.round((42 + productIndex * 7 + storeIndex * 4) * weekdayFactor);
        const predictedUnitsSold = Math.max(
          1,
          Math.round(unitsSold * (0.94 + ((position + day) % 5) * 0.025)),
        );
        const inventoryLevel = Math.round(520 - day * 7 + position * 31 + ((day + position) % 6) * 24);
        const unitsOrdered = inventoryLevel < 220 ? 180 + position * 12 : 45 + position * 8;

        items.push({
          id: `${dateString}-${product.id}-${store}`,
          product_id: product.id,
          store_id: store,
          date: dateString,
          inventory_level: inventoryLevel,
          units_sold: unitsSold,
          units_ordered: unitsOrdered,
          demand_forecast: Math.round(predictedUnitsSold * 1.08),
          predicted_units_sold: predictedUnitsSold,
          price: product.price,
          discount: 5 + (day % 3) * 5,
          competitor_pricing: product.price * (0.96 + (position % 4) * 0.015),
          revenue: Number((unitsSold * product.price * 0.95).toFixed(2)),
          stock_movement: unitsOrdered - unitsSold,
          inventory_turnover: Number((unitsSold / Math.max(inventoryLevel, 1) * 30).toFixed(2)),
          category: product.category,
          region: regions[storeIndex],
          weather_condition: day % 7 === 0 ? 'Rainy' : day % 5 === 0 ? 'Cloudy' : 'Sunny',
          seasonality: day > 22 ? 'High' : 'Normal',
          holiday_promotion: day % 11 === 0,
          reorder_alert: inventoryLevel < 220,
        });
      });
    });
  }

  return items.sort((a, b) => b.date.localeCompare(a.date));
}

export interface DemoNotification {
  id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  created_at: string;
}

export function getDemoNotifications(): DemoNotification[] {
  const now = new Date();
  return [
    {
      id: 'demo-notification-1',
      type: 'reorder',
      title: 'Low inventory: P004',
      message: 'Inventory for P004 at Store S002 is below the 220-unit reorder threshold.',
      read: false,
      created_at: new Date(now.getTime() - 35 * 60 * 1000).toISOString(),
    },
    {
      id: 'demo-notification-2',
      type: 'anomaly',
      title: 'Sales anomaly detected',
      message: 'P001 sales in the South region were 18% above the forecast.',
      read: false,
      created_at: new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'demo-notification-3',
      type: 'forecast',
      title: 'Weekly forecast refreshed',
      message: 'The LightGBM forecast is ready for the next seven days.',
      read: true,
      created_at: new Date(now.getTime() - 26 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'demo-notification-4',
      type: 'system',
      title: 'Inventory sync completed',
      message: 'Demo inventory data and model predictions were synchronized successfully.',
      read: true,
      created_at: new Date(now.getTime() - 48 * 60 * 60 * 1000).toISOString(),
    },
  ];
}
