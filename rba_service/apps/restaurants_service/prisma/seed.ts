import { PrismaClient } from 'generated/client';
import { Client } from '@opensearch-project/opensearch';

const prisma = new PrismaClient();

const es = new Client({
  node: process.env.ELASTICSEARCH_URL,
  auth: {
    username: process.env.ELASTIC_USERNAME!,
    password: process.env.ELASTIC_PASSWORD!,
  },
  ssl: { rejectUnauthorized: false },
});

const PREVIEW_IMG =
  'https://ik.imagekit.io/rofgr5i6n/illustration-restaurant-vector-set_53876-35090_-aqxAD7PJ.webp';

/**
 * Expanded Dish Templates
 */
const DISH_LIBRARY: Record<string, any[]> = {
  INDIAN: [
    {
      name: 'Paneer Butter Masala',
      category: 'CURRY',
      foodType: 'VEG',
      price: 220,
    },
    { name: 'Dal Makhani', category: 'DAL', foodType: 'VEG', price: 180 },
    {
      name: 'Chicken Tikka',
      category: 'TANDOOR',
      foodType: 'NON_VEG',
      price: 260,
    },
    {
      name: 'Butter Chicken',
      category: 'CURRY',
      foodType: 'NON_VEG',
      price: 280,
    },
    { name: 'Naan Butter', category: 'NAAN', foodType: 'VEG', price: 45 },
    { name: 'Roti Tandoori', category: 'ROTI', foodType: 'VEG', price: 20 },
    { name: 'Lassi Sweet', category: 'LASSI', foodType: 'VEG', price: 80 },
    { name: 'Masala Chai', category: 'CHAI', foodType: 'VEG', price: 30 },
    { name: 'Samosa', category: 'SNACKS', foodType: 'VEG', price: 20 },
    { name: 'Veg Thali', category: 'THALI', foodType: 'VEG', price: 180 },
  ],

  FAST_FOOD: [
    { name: 'Veg Burger', category: 'BURGER', foodType: 'VEG', price: 99 },
    {
      name: 'Chicken Burger',
      category: 'BURGER',
      foodType: 'NON_VEG',
      price: 129,
    },
    { name: 'French Fries', category: 'SNACKS', foodType: 'VEG', price: 79 },
    { name: 'Garlic Bread', category: 'STARTER', foodType: 'VEG', price: 149 },
    { name: 'Veg Pizza', category: 'PIZZA', foodType: 'VEG', price: 250 },
    {
      name: 'Chicken Loaded Pizza',
      category: 'PIZZA',
      foodType: 'NON_VEG',
      price: 350,
    },
    { name: 'Cold Coffee', category: 'COFFEE', foodType: 'VEG', price: 120 },
    {
      name: 'Cheese Sandwich',
      category: 'SNACKS',
      foodType: 'VEG',
      price: 140,
    },
    { name: 'Pasta Alfredo', category: 'SNACKS', foodType: 'VEG', price: 200 },
  ],

  CHINESE: [
    { name: 'Veg Momos', category: 'MOMOS', foodType: 'VEG', price: 110 },
    {
      name: 'Chicken Momos',
      category: 'MOMOS',
      foodType: 'NON_VEG',
      price: 140,
    },
    { name: 'Hakka Noodles', category: 'RICE', foodType: 'VEG', price: 150 },
    {
      name: 'Chicken Hakka Noodles',
      category: 'RICE',
      foodType: 'NON_VEG',
      price: 190,
    },
    { name: 'Veg Fried Rice', category: 'RICE', foodType: 'VEG', price: 150 },
    {
      name: 'Chicken Fried Rice',
      category: 'RICE',
      foodType: 'NON_VEG',
      price: 180,
    },
    { name: 'Manchurian Veg', category: 'CURRY', foodType: 'VEG', price: 160 },
    {
      name: 'Chicken Manchurian',
      category: 'CURRY',
      foodType: 'NON_VEG',
      price: 200,
    },
    { name: 'Spring Rolls', category: 'SNACKS', foodType: 'VEG', price: 100 },
  ],

  AMERICAN: [
    {
      name: 'BBQ Chicken Wings',
      category: 'STARTER',
      foodType: 'NON_VEG',
      price: 250,
    },
    {
      name: 'Grilled Cheese Sandwich',
      category: 'SNACKS',
      foodType: 'VEG',
      price: 180,
    },
    { name: 'Mac and Cheese', category: 'SNACKS', foodType: 'VEG', price: 220 },
    {
      name: 'Beef Burger',
      category: 'BURGER',
      foodType: 'NON_VEG',
      price: 280,
    },
    {
      name: 'Chicken Popcorn',
      category: 'SNACKS',
      foodType: 'NON_VEG',
      price: 160,
    },
    {
      name: 'Blueberry Pancakes',
      category: 'DESSERT',
      foodType: 'VEG',
      price: 199,
    },
    {
      name: 'Chocolate Milkshake',
      category: 'SHAKE',
      foodType: 'VEG',
      price: 160,
    },
  ],

  MEXICAN: [
    { name: 'Veg Tacos', category: 'SNACKS', foodType: 'VEG', price: 180 },
    {
      name: 'Chicken Tacos',
      category: 'SNACKS',
      foodType: 'NON_VEG',
      price: 220,
    },
    { name: 'Nachos Cheese', category: 'SNACKS', foodType: 'VEG', price: 160 },
    { name: 'Burrito Veg', category: 'RICE', foodType: 'VEG', price: 240 },
    {
      name: 'Chicken Burrito',
      category: 'RICE',
      foodType: 'NON_VEG',
      price: 280,
    },
    { name: 'Quesadilla Veg', category: 'SNACKS', foodType: 'VEG', price: 200 },
    {
      name: 'Mexican Rice Bowl',
      category: 'RICE',
      foodType: 'VEG',
      price: 220,
    },
  ],
};

/**
 * Generate 10–12 dishes per restaurant
 */
function generateDishesForRestaurant(cuisines: string[]) {
  let dishPool: any[] = [];

  cuisines.forEach((c) => {
    if (DISH_LIBRARY[c]) dishPool = [...dishPool, ...DISH_LIBRARY[c]];
  });

  if (dishPool.length === 0) {
    dishPool = [
      {
        name: 'Chef Special Dish',
        category: 'STARTER',
        foodType: 'VEG',
        price: 150,
      },
    ];
  }

  const count = Math.floor(Math.random() * 3) + 10; // 10 to 12 dishes

  return dishPool.sort(() => 0.5 - Math.random()).slice(0, count);
}

function buildEsDishDoc(dish: any) {
  return {
    id: dish.id,
    restaurantId: dish.restaurantId,
    name: dish.name,
    description: dish.description,
    category: dish.category,
    foodType: dish.foodType,
    previewImg: dish.previewImg,
    price: dish.price,
    isAvailable: dish.isAvailable,
    createdAt: dish.createdAt,
    updatedAt: dish.updatedAt,
  };
}

async function syncDishToES(dish: any) {
  const body = buildEsDishDoc(dish);

  await es.index({
    index: 'dishes',
    id: dish.id,
    body,
  });

  console.log(`   → ES synced dish: ${dish.name}`);
}

async function main() {
  console.log(`\n🍽 Generating 10–12 dishes for each restaurant...\n`);

  const restaurants = await prisma.restaurant.findMany({
    include: { address: true },
  });

  for (const r of restaurants) {
    console.log(`🏪 ${r.name}`);

    const generated = generateDishesForRestaurant(r.cuisines);

    for (const d of generated) {
      const dish = await prisma.dish.create({
        data: {
          restaurantId: r.id,
          name: d.name,
          description: `${d.name} prepared fresh and delicious.`,
          price: d.price,
          category: d.category,
          foodType: d.foodType,
          previewImg: PREVIEW_IMG,
        },
      });

      console.log(`   ✔ Added dish: ${dish.name}`);
      await syncDishToES(dish);
    }
  }

  console.log(`\n🎉 ALL DONE! Dishes added + synced to Elasticsearch.\n`);
}

main().finally(() => prisma.$disconnect());
