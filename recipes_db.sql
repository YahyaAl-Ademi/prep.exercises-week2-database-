

-- Table to store recipes
CREATE TABLE recipes (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    cuisine VARCHAR(50),          
    vegetarian BOOLEAN DEFAULT FALSE, 
    vegan BOOLEAN DEFAULT FALSE,       
    needs_baking BOOLEAN DEFAULT TRUE 
);

-- Table to store categories
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

-- Table to store ingredients
CREATE TABLE ingredients (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL
);

-- Table to store instructions
CREATE TABLE instructions (
    id SERIAL PRIMARY KEY,
    text TEXT NOT NULL
);


--  Create Many-to-Many Relationship Tables
-- ===============================

-- Recipes <-> Categories
CREATE TABLE recipe_categories (
    recipe_id INT,
    category_id INT,
    PRIMARY KEY (recipe_id, category_id),
    FOREIGN KEY (recipe_id) REFERENCES recipes(id),
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- Recipes <-> Ingredients
CREATE TABLE recipe_ingredients (
    recipe_id INT,
    ingredient_id INT,
    quantity DECIMAL,
    unit VARCHAR(20),
    PRIMARY KEY (recipe_id, ingredient_id),
    FOREIGN KEY (recipe_id) REFERENCES recipes(id),
    FOREIGN KEY (ingredient_id) REFERENCES ingredients(id)
);

-- Recipes <-> Instructions (with step number)
CREATE TABLE recipe_instructions (
    recipe_id INT,
    instruction_id INT NOT NULL,
    step_number INT,
    duration_minutes INT,
    PRIMARY KEY (recipe_id, step_number),
    FOREIGN KEY (recipe_id) REFERENCES recipes(id),
    FOREIGN KEY (instruction_id) REFERENCES instructions(id)
);


-- 1. All vegetarian recipes with potatoes
SELECT recipes.name AS recipe_name
FROM recipes
JOIN recipe_ingredients ON recipes.id = recipe_ingredients.recipe_id
JOIN ingredients ON recipe_ingredients.ingredient_id = ingredients.id
WHERE recipes.vegetarian = TRUE
  AND ingredients.name = 'Potato';

-- 2. All cakes that do not need baking
SELECT recipes.name AS recipe_name
FROM recipes
JOIN recipe_categories ON recipes.id = recipe_categories.recipe_id
JOIN categories ON recipe_categories.category_id = categories.id
WHERE categories.name = 'Cake'
  AND recipes.needs_baking = FALSE;

-- 3. All vegan and Japanese recipes
SELECT recipes.id,
       recipes.name AS recipe_name,
       recipes.cuisine,
       recipes.vegetarian,
       recipes.vegan,
       recipes.needs_baking
FROM recipes
WHERE recipes.vegan = TRUE
  AND recipes.cuisine = 'Japanese';
