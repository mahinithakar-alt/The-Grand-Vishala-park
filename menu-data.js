/* =========================================================
   The Grand Vishala — Menu data
   menu-data.js  |  The ONLY file to edit when the restaurant's
   real menu arrives. menu.js reads this and builds the page.

   Every item below is a clearly marked SAMPLE placeholder.
   To use a real dish, replace its fields and set sample: false.

   Item fields
     id           unique text, e.g. "lunch-1"
     name         dish name
     category     "breakfast" | "lunch" | "dinner" | "beverages"
     diet         "veg" | "nonveg"
     price        number in rupees (e.g. 180), or null if not decided yet
     description  one short sentence
     image        optional, e.g. "images/dal-tadka.jpg" (restaurant's own photo)
     sample       true while the item is a placeholder
   ========================================================= */

window.GV_MENU = {
  categories: [
    { id: "breakfast", label: "Breakfast" },
    { id: "lunch", label: "Lunch" },
    { id: "dinner", label: "Dinner" },
    { id: "beverages", label: "Beverages" }
  ],

  items: [
    { id: "breakfast-1", name: "Sample Breakfast Item 1", category: "breakfast", diet: "veg",    price: null, description: "Sample description. Replace with the real dish details.", sample: true },
    { id: "breakfast-2", name: "Sample Breakfast Item 2", category: "breakfast", diet: "veg",    price: null, description: "Sample description. Replace with the real dish details.", sample: true },
    { id: "breakfast-3", name: "Sample Breakfast Item 3", category: "breakfast", diet: "nonveg", price: null, description: "Sample description. Replace with the real dish details.", sample: true },
    { id: "breakfast-4", name: "Sample Breakfast Item 4", category: "breakfast", diet: "veg",    price: null, description: "Sample description. Replace with the real dish details.", sample: true },

    { id: "lunch-1", name: "Sample Lunch Item 1", category: "lunch", diet: "veg",    price: null, description: "Sample description. Replace with the real dish details.", sample: true },
    { id: "lunch-2", name: "Sample Lunch Item 2", category: "lunch", diet: "nonveg", price: null, description: "Sample description. Replace with the real dish details.", sample: true },
    { id: "lunch-3", name: "Sample Lunch Item 3", category: "lunch", diet: "veg",    price: null, description: "Sample description. Replace with the real dish details.", sample: true },
    { id: "lunch-4", name: "Sample Lunch Item 4", category: "lunch", diet: "nonveg", price: null, description: "Sample description. Replace with the real dish details.", sample: true },

    { id: "dinner-1", name: "Sample Dinner Item 1", category: "dinner", diet: "veg",    price: null, description: "Sample description. Replace with the real dish details.", sample: true },
    { id: "dinner-2", name: "Sample Dinner Item 2", category: "dinner", diet: "nonveg", price: null, description: "Sample description. Replace with the real dish details.", sample: true },
    { id: "dinner-3", name: "Sample Dinner Item 3", category: "dinner", diet: "nonveg", price: null, description: "Sample description. Replace with the real dish details.", sample: true },
    { id: "dinner-4", name: "Sample Dinner Item 4", category: "dinner", diet: "veg",    price: null, description: "Sample description. Replace with the real dish details.", sample: true },

    { id: "beverages-1", name: "Sample Beverage 1", category: "beverages", diet: "veg", price: null, description: "Sample description. Replace with the real drink details.", sample: true },
    { id: "beverages-2", name: "Sample Beverage 2", category: "beverages", diet: "veg", price: null, description: "Sample description. Replace with the real drink details.", sample: true },
    { id: "beverages-3", name: "Sample Beverage 3", category: "beverages", diet: "veg", price: null, description: "Sample description. Replace with the real drink details.", sample: true },
    { id: "beverages-4", name: "Sample Beverage 4", category: "beverages", diet: "veg", price: null, description: "Sample description. Replace with the real drink details.", sample: true }
  ]
};
