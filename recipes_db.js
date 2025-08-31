import { Pool } from "pg";

const pool = new Pool({
  host: "localhost",
  user: "hyfuser",
  password: "hyfpassword",
  database: "recipes_db",
  port: 5432,
});

async function main() {
  try {
    const reuslt = await pool.query(`SELECT recipes.name AS recipe_name
    FROM recipes
    JOIN recipe_ingredients ON recipes.id = recipe_ingredients.recipe_id
    JOIN ingredients ON recipe_ingredients.ingredient_id = ingredients.id
    WHERE recipes.vegetarian = TRUE
    AND ingredients.name = 'Potato';
    `);
    console.log("All the vegetarian recipes with potatoes")
    console.table(reuslt.rows);

    const reuslt2 = await pool.query(`SELECT recipes.name AS recipe_name
    FROM recipes
    JOIN recipe_categories ON recipes.id = recipe_categories.recipe_id
    JOIN categories ON recipe_categories.category_id = categories.id
    WHERE categories.name = 'Cake'
    AND recipes.needs_baking = FALSE;
    `);
    console.log("All the cakes that do not need baking")
    console.table(reuslt2.rows);

    const reuslt3 = await pool.query(`SELECT recipes.id,
    recipes.name AS recipe_name,
    recipes.cuisine,
     recipes.vegetarian,
    recipes.vegan,
    recipes.needs_baking
    FROM recipes
    WHERE recipes.vegan = TRUE
    AND recipes.cuisine = 'Japanese';
            `);
    console.log("All the vegan and Japanese recipes")
    console.table(reuslt3.rows);

  } catch (error) {
    console.error("Error", error);
  } finally {
    await pool.end();
  }
}
main();
