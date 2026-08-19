import steak from "@/assets/dish-steak.jpg";
import seafood from "@/assets/dish-seafood.jpg";
import dessert from "@/assets/dish-dessert.jpg";
import pasta from "@/assets/dish-pasta.jpg";

export type DietaryTag = "vegetarian" | "spicy" | "gluten-free";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  popular?: boolean;
  tags?: DietaryTag[];
}

export interface MenuCategory {
  id: string;
  name: string;
  blurb: string;
  items: MenuItem[];
}

export const menu: MenuCategory[] = [
  {
    id: "starters",
    name: "Starters",
    blurb: "Delicate openings designed to awaken the palate.",
    items: [
      {
        id: "s1",
        name: "Oscietra Caviar Tartlet",
        description: "Buckwheat shell, crème fraîche, chive oil, 12g Oscietra.",
        price: 46,
        image: seafood,
        popular: true,
      },
      {
        id: "s2",
        name: "Heirloom Beet Carpaccio",
        description: "Whipped goat curd, candied walnut, aged balsamic pearls.",
        price: 24,
        image: dessert,
        tags: ["vegetarian", "gluten-free"],
      },
      {
        id: "s3",
        name: "Wagyu Tartare",
        description: "Hand-cut A5 wagyu, smoked yolk, nasturtium, brioche crisp.",
        price: 38,
        image: steak,
        popular: true,
      },
    ],
  },
  {
    id: "soups",
    name: "Soups",
    blurb: "Slow-built broths, finished tableside.",
    items: [
      {
        id: "so1",
        name: "Lobster Bisque",
        description: "Cognac cream, tarragon oil, poached claw meat.",
        price: 26,
        image: seafood,
        popular: true,
      },
      {
        id: "so2",
        name: "Black Truffle Velouté",
        description: "Périgord truffle, chestnut, brown butter foam.",
        price: 28,
        image: pasta,
        tags: ["vegetarian"],
      },
    ],
  },
  {
    id: "main-course",
    name: "Main Course",
    blurb: "The heart of the tasting journey.",
    items: [
      {
        id: "m1",
        name: "Duck à l'Orange Moderne",
        description: "Aged Anjou duck breast, blood orange gastrique, endive.",
        price: 62,
        image: steak,
      },
      {
        id: "m2",
        name: "Rack of Lamb Provençal",
        description: "Herb crust, sunchoke purée, sauce vierge.",
        price: 68,
        image: steak,
        popular: true,
      },
      {
        id: "m3",
        name: "Saffron Root Vegetable Tagine",
        description: "Charred baby vegetables, preserved lemon, harissa.",
        price: 42,
        image: pasta,
        tags: ["vegetarian", "spicy"],
      },
    ],
  },
  {
    id: "seafood",
    name: "Seafood",
    blurb: "Day-boat catch, flown in each morning.",
    items: [
      {
        id: "f1",
        name: "Hokkaido Scallops",
        description: "Cauliflower velouté, brown butter, sea grapes.",
        price: 58,
        image: seafood,
        popular: true,
        tags: ["gluten-free"],
      },
      {
        id: "f2",
        name: "Butter-Poached Lobster",
        description: "Vanilla beurre blanc, leek ash, caviar crown.",
        price: 74,
        image: seafood,
      },
      {
        id: "f3",
        name: "Chili Miso Black Cod",
        description: "48-hour marinade, pickled daikon, shiso.",
        price: 64,
        image: seafood,
        tags: ["spicy"],
      },
    ],
  },
  {
    id: "steaks",
    name: "Steaks",
    blurb: "Dry-aged in-house for a minimum of 45 days.",
    items: [
      {
        id: "st1",
        name: "A5 Miyazaki Wagyu",
        description: "Binchotan grilled, 120g, smoked maldon, wasabi root.",
        price: 145,
        image: steak,
        popular: true,
      },
      {
        id: "st2",
        name: "Dry-Aged Ribeye",
        description: "60-day aged, bone marrow butter, triple-cooked potato.",
        price: 92,
        image: steak,
      },
      {
        id: "st3",
        name: "Châteaubriand for Two",
        description: "Carved tableside, sauce béarnaise, seasonal garnish.",
        price: 180,
        image: steak,
      },
    ],
  },
  {
    id: "pasta",
    name: "Pasta",
    blurb: "Hand-rolled each morning by our pasta atelier.",
    items: [
      {
        id: "p1",
        name: "Truffle Tagliatelle",
        description: "Fresh Alba truffle, aged parmigiano, egg yolk emulsion.",
        price: 54,
        image: pasta,
        popular: true,
        tags: ["vegetarian"],
      },
      {
        id: "p2",
        name: "Lobster Cappellacci",
        description: "Bisque reduction, tarragon, sea urchin butter.",
        price: 58,
        image: pasta,
      },
      {
        id: "p3",
        name: "'Nduja Rigatoni",
        description: "Calabrian chili, stracciatella, basil oil.",
        price: 38,
        image: pasta,
        tags: ["spicy"],
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    blurb: "Patisserie theatre to close the evening.",
    items: [
      {
        id: "d1",
        name: "Gold Leaf Chocolate Sphere",
        description: "Valrhona ganache, salted caramel, warm poured chocolate.",
        price: 26,
        image: dessert,
        popular: true,
        tags: ["vegetarian"],
      },
      {
        id: "d2",
        name: "Grand Marnier Soufflé",
        description: "Twenty-minute bake, crème anglaise, orange confit.",
        price: 24,
        image: dessert,
        tags: ["vegetarian"],
      },
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    blurb: "Signature cocktails from our marble bar.",
    items: [
      {
        id: "dr1",
        name: "Smoked Gold Old Fashioned",
        description: "Japanese whisky, cherrywood smoke, 24k gold flake.",
        price: 28,
        image: dessert,
        popular: true,
      },
      {
        id: "dr2",
        name: "Luxor Spritz",
        description: "Champagne, saffron cordial, grapefruit oil.",
        price: 22,
        image: seafood,
        tags: ["vegetarian"],
      },
    ],
  },
  {
    id: "wine",
    name: "Wine Collection",
    blurb: "Twelve hundred labels held in our cellar.",
    items: [
      {
        id: "w1",
        name: "Château Margaux 2010",
        description: "Bordeaux, France. Full-bodied, cassis, violet, cedar.",
        price: 890,
        image: steak,
      },
      {
        id: "w2",
        name: "Domaine Leflaive Puligny-Montrachet",
        description: "Burgundy, France. Citrus, hazelnut, flint minerality.",
        price: 420,
        image: pasta,
        popular: true,
      },
      {
        id: "w3",
        name: "Krug Grande Cuvée",
        description: "Champagne, France. Brioche, quince, lingering finish.",
        price: 380,
        image: dessert,
      },
    ],
  },
];
