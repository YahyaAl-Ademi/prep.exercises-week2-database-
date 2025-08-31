import { Pool } from "pg";

const pool = new Pool({
  host: "localhost",
  user: "hyfuser",
  password: "hyfpassword",
  database: "recipes_db",
  port: 5432,
});

async function insertData() {
  try {
    // 1. Insert categories
    await pool.query(`
      INSERT INTO categories (name) VALUES
      ('Cake'), ('No-Bake'), ('Vegetarian'), ('Vegan'), ('Japanese')
      ON CONFLICT (name) DO NOTHING;
    `);

    // 2. Insert ingredients
    await pool.query(`
      INSERT INTO ingredients (name) VALUES
      ('Potato'), ('Cheese'), ('Flour'), ('Eggs'), ('Milk')
      ON CONFLICT (name) DO NOTHING;
    `);

    // 3. Insert recipes
    await pool.query(`
      INSERT INTO recipes (name, cuisine, vegetarian, vegan, needs_baking) VALUES
      ('No-Bake Cheesecake', NULL, TRUE, FALSE, FALSE),
      ('Potato Salad', NULL, TRUE, TRUE, FALSE),
      ('Japanese Vegan Sushi', 'Japanese', TRUE, TRUE, FALSE);
    `);

    // 4. Link recipes to categories
    await pool.query(`
      INSERT INTO recipe_categories (recipe_id, category_id) VALUES
      (1, 1), (1, 2),  
      (2, 3),           
      (3, 4), (3, 5)    
    `);

    // 5. Link recipes to ingredients
    await pool.query(`
      INSERT INTO recipe_ingredients (recipe_id, ingredient_id) VALUES
      (1, 2), (1, 3), (1, 4),   
      (2, 1), (2, 5),           
      (3, 1)                    
    `);

    console.log("data inserted successfully!");
    
  } catch (err) {
    console.error("Error", err);
  } finally {
    await pool.end();
  }
}

insertData();
