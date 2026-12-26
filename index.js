let food = document.querySelector(".food");

let indian = document.querySelector("#indian");
let chinese = document.querySelector("#chinese");
let thai = document.querySelector("#thai");
let canadian = document.querySelector("#canadian");
let russian = document.querySelector("#russian");
let british = document.querySelector("#british");

let recipe;

const fetchData = async (area) => {
  const api = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`,
  );
  const data = await api.json();
  recipe = data.meals;
  // console.log(data.meals);
  console.log("my recipe = ", recipe);
  showData(recipe);
};
fetchData("india");

const searchRecipe = () => {
  let input = document.querySelector("#search");

  input.addEventListener("keydown", async (event) => {
    if (event.key === "Enter") {
      let inputValue = input.value;
      // console.log(inputValue);

      const api = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${inputValue}`,
      );
      const data = await api.json();
      recipe = data.meals;
      showData(recipe);
    }
  });
};

searchRecipe();

let showData = (recipe) => {
  food.innerHTML = recipe.map(
    (meal) =>
      `
    <div style="text-align:center; margin:3rem;">
      <div>
        <img src=${meal.strMealThumb} style="width:220px; border-radius:10px; border: 2px solid blue" />
      </div>
      <h5 style="margin:1rem; color:white; width:220px;">${meal.strMeal}</h5>
      <div>
      </div>
    </div>
  `,
  );
};

british.addEventListener("click", () => {
  fetchData("british");
});

indian.addEventListener("click", () => {
  fetchData("india");
});

thai.addEventListener("click", () => {
  fetchData("thailand");
});

russian.addEventListener("click", () => {
  fetchData("russia");
});

canadian.addEventListener("click", () => {
  fetchData("canada");
});

chinese.addEventListener("click", () => {
  fetchData("china");
});
