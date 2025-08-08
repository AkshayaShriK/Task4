const recipes = [
  { name: "Pancakes", category: "Breakfast", ingredients: ["Flour", "Milk", "Eggs"], image: "pic2.png" },
  { name: "Chocolate Cake", category: "Dessert", ingredients: ["Cocoa", "Flour", "Sugar"], image: "pic3.png" },
  { name: "Vegan Salad", category: "Vegan", ingredients: ["Lettuce", "Tomato", "Cucumber"], image: "pic4.png" },
  { name: "Omelette", category: "Breakfast", ingredients: ["Eggs", "Onion", "Pepper"], image: "pic1.png" }
];

const recipeContainer = document.getElementById("recipeContainer");
const userRecipeContainer = document.getElementById("userRecipeContainer");
const userRecipes = [];

function displayRecipes(list, container) {
  container.innerHTML = "";
  list.forEach(recipe => {
    container.innerHTML += `
      <div class="card">
        <img src="${recipe.image}" alt="${recipe.name}">
        <h3>${recipe.name}</h3>
        <p>${recipe.ingredients.join(", ")}</p>
      </div>
    `;
  });
}

// Initial display
displayRecipes(recipes, recipeContainer);

// Filter buttons
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    const category = button.getAttribute("data-category");
    const filtered = category === "All" ? recipes : recipes.filter(r => r.category === category);
    displayRecipes(filtered, recipeContainer);
  });
});

// Search functionality
document.getElementById("searchInput").addEventListener("input", (e) => {
  const searchText = e.target.value.toLowerCase();
  const filtered = recipes.filter(r => r.name.toLowerCase().includes(searchText));
  displayRecipes(filtered, recipeContainer);
});

// Add recipe form
document.getElementById("recipeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("userName").value.trim();
  const category = document.getElementById("userCategory").value.trim();
  const ingredients = document.getElementById("userIngredients").value.trim().split(",");
  const image = document.getElementById("userImage").value.trim();

  const newRecipe = { name, category, ingredients, image };
  userRecipes.push(newRecipe);
  displayRecipes(userRecipes, userRecipeContainer);

  e.target.reset();
});
