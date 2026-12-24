export type KitItem = {
  name: string;
  quantity: string;
};

export type GroceryKit = {
  id: string;
  slug: string;
  name: string;
  price: number;
  description: string;
  items: KitItem[];
};

export const groceryKits: GroceryKit[] = [
  {
    id: "budget-kit",
    slug: "budget-kit",
    name: "Budget Grocery Kit",
    price: 1100,
    description: "Everyday grocery essentials for your home.",
    items: [
      { name: "First grain item (name to confirm)", quantity: "2 KG" },
      { name: "Kanki / Broken Rice", quantity: "5 KG" },
      { name: "Mustard Oil", quantity: "2 L" },
      { name: "Refined Oil", quantity: "1 L" },
      { name: "Tata Salt", quantity: "1 KG" },
      { name: "Red Chilli Powder", quantity: "100 GM" },
      { name: "Coriander Powder", quantity: "100 GM" },
      { name: "Turmeric Powder", quantity: "100 GM" },
      { name: "Laundry Soap", quantity: "3 PCS" },
      { name: "Bathing Soap", quantity: "3 PCS" },
      { name: "Dishwashing Soap", quantity: "3 PCS" },
      { name: "Matchboxes", quantity: "14 PCS" },
      { name: "Cumin Seeds", quantity: "50 GM" },
    ],
  },
  {
    id: "family-kit",
    slug: "family-kit",
    name: "Family Grocery Kit",
    price: 1175,
    description: "A convenient collection of household grocery essentials.",
    items: [
      { name: "Kanki / Broken Rice", quantity: "5 KG" },
      { name: "First grain item (name to confirm)", quantity: "2 KG" },
      { name: "Mustard Oil", quantity: "2 L" },
      { name: "Refined Oil", quantity: "1 L" },
      { name: "Arhar / Toor Dal", quantity: "2 KG" },
      { name: "Salt", quantity: "1 KG" },
      { name: "Red Chilli Powder", quantity: "100 GM" },
      { name: "Turmeric Powder", quantity: "100 GM" },
      { name: "Coriander Powder", quantity: "100 GM" },
      { name: "Bathing Soap", quantity: "3 PCS" },
      { name: "Laundry Soap", quantity: "3 PCS" },
      { name: "Matchboxes", quantity: "14 PCS" },
      { name: "Cumin Seeds", quantity: "50 GM" },
    ],
  },
];
