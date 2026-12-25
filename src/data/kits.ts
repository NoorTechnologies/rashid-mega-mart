type KitItem = {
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
  {
    id: "premium-kit",
    slug: "premium-kit",
    name: "Premium Grocery Kit",
    price: 2149,
    description: "A generous collection of daily groceries, kitchen essentials and household needs for your family.",
    items: [
      { name: "Rice", quantity: "5 KG" },
      { name: "Mustard Oil", quantity: "3 L" },
      { name: "Refined Oil", quantity: "1 L" },
      { name: "Salt", quantity: "2 PACKS" },
      { name: "Red Chilli", quantity: "100 GM" },
      { name: "Turmeric", quantity: "100 GM" },
      { name: "Coriander", quantity: "100 GM" },
      { name: "Laundry Item", quantity: "100 GM" },
      { name: "Bath Soap", quantity: "12 PCS" },
      { name: "Dish Soap", quantity: "6 PCS" },
      { name: "Detergent", quantity: "1 PACK" },
      { name: "Sugar", quantity: "5 KG" },
      { name: "Black Pepper", quantity: "50 GM" },
      { name: "Fennel Seeds", quantity: "25 GM" },
      { name: "Cumin Seeds", quantity: "80 GM" },
      { name: "Cardamom", quantity: "50 GM" },
      { name: "Cloves", quantity: "25 GM" },
      { name: "Incense Sticks", quantity: "3 PACKS" },
      { name: "Coriander Powder", quantity: "250 GM" },
      { name: "Dal", quantity: "3 KG" },
      { name: "Badi", quantity: "1 PACK" },
      { name: "Vermicelli", quantity: "1 PACK" },
      { name: "Maggi", quantity: "2 PACKS" },
      { name: "Maggi Masala", quantity: "5 PCS" },
      { name: "Pasta", quantity: "500 GM" },
    ],
  },
];
