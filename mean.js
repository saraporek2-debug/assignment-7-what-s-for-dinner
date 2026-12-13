var meals = [
  {
    name: "Macarona Bachamel",
    image: "image/bashamel.jpg",
    description:
      "Baked pasta layered with spiced minced meat and creamy bachamel",
    cuisine: "Egyptian",
    level: "Intermediate",
    rating: 4.8,
    reviews: 421,
    prepTime: 25,
    cookTime: 45,
    servings: 6,
    ingredients: [
      "500g penne pasta",
      "400g minced beef",
      "1 onion, diced",
      "2 tablespoons tomato paste",
      "4 tablespoons butter",
      "4 tablespoons flour",
      "1 liter milk",
      "1 cup grated cheese",
      "1 pinch nutmeg",
    ],
    instructions: [
      "Boil the pasta until almost tender, then drain.",
      "Cook the onion and beef, add tomato paste, salt and pepper.",
      "Melt the butter, stir in the flour, then add the milk slowly.",
      "Cook the sauce until thick and add the nutmeg.",
      "Layer half the pasta, the meat, then the rest of the pasta.",
      "Cover with bachamel and cheese, bake at 200°C until golden.",
    ],
    nutrition: {
      calories: "680 kcal",
      protein: "32 g",
      carbs: "62 g",
      fat: "34 g",
    },
    tips: [
      "Use warm milk so the sauce stays smooth.",
      "Let it rest 10 minutes before cutting.",
    ],
  },
  {
    name: "Chicken Shawarma",
    image: "image/shawerma.jpg",
    description:
      "Juicy marinated chicken, grilled and wrapped with garlic sauce",
    cuisine: "Middle Eastern",
    level: "Beginner",
    rating: 4.7,
    reviews: 389,
    prepTime: 20,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "700g chicken thighs, sliced",
      "1 cup plain yogurt",
      "3 tablespoons shawarma spice",
      "4 cloves garlic, minced",
      "2 tablespoons lemon juice",
      "2 tablespoons oil",
      "4 pita breads",
      "Pickles and tahini sauce",
    ],
    instructions: [
      "Mix the yogurt, spices, garlic, lemon juice and oil.",
      "Marinate the chicken for at least 2 hours.",
      "Cook the chicken in a very hot pan until charred.",
      "Warm the pita bread.",
      "Fill with chicken, pickles and sauce, then roll.",
    ],
    nutrition: {
      calories: "490 kcal",
      protein: "41 g",
      carbs: "36 g",
      fat: "19 g",
    },
    tips: [
      "Marinate overnight for the best flavor.",
      "Cook in small batches so the chicken browns.",
    ],
  },
  {
    name: "Koshari",
    image: "image/koshary.jpg",
    description:
      "Egypt's favorite comfort bowl of rice, lentils and spicy tomato sauce",
    cuisine: "Egyptian",
    level: "Beginner",
    rating: 4.9,
    reviews: 512,
    prepTime: 15,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "1 cup rice",
      "1 cup brown lentils",
      "1 cup macaroni",
      "1 cup chickpeas, cooked",
      "3 onions, thinly sliced",
      "400g tomato sauce",
      "3 cloves garlic",
      "2 tablespoons vinegar",
      "1 teaspoon cumin",
    ],
    instructions: [
      "Boil the lentils until tender, then drain.",
      "Cook the rice with the lentils together.",
      "Boil the macaroni separately.",
      "Fry the sliced onions until golden and crispy.",
      "Simmer garlic, tomato sauce, vinegar and cumin for 10 minutes.",
      "Layer rice, macaroni, chickpeas, sauce and crispy onions.",
    ],
    nutrition: {
      calories: "610 kcal",
      protein: "20 g",
      carbs: "105 g",
      fat: "12 g",
    },
    tips: [
      "Fry the onions in batches so they stay crispy.",
      "Add chili sauce (shatta) for heat.",
    ],
  },
  {
    name: "Mahshi",
    image: "image/Mahshi.jpg",
    description:
      "Vegetables stuffed with herbed rice and cooked in tomato broth",
    cuisine: "Egyptian",
    level: "Advanced",
    rating: 4.8,
    reviews: 365,
    prepTime: 60,
    cookTime: 60,
    servings: 6,
    ingredients: [
      "2 cups Egyptian rice",
      "Zucchini, peppers and eggplants",
      "Cabbage or grape leaves",
      "1 bunch parsley",
      "1 bunch dill",
      "1 bunch cilantro",
      "3 tomatoes, grated",
      "2 tablespoons tomato paste",
      "1 teaspoon cumin and salt",
    ],
    instructions: [
      "Wash the rice and mix with chopped herbs, tomato, cumin and salt.",
      "Hollow out the vegetables and blanch the leaves.",
      "Stuff each vegetable about three quarters full.",
      "Pack them tightly in a pot.",
      "Add tomato broth and cook on low heat for about 1 hour.",
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "9 g",
      carbs: "68 g",
      fat: "9 g",
    },
    tips: [
      "Do not overfill, the rice expands as it cooks.",
      "Place a plate on top to keep the vegetables in place.",
    ],
  },
  {
    name: "Hamam Mahshi",
    image: "image/hamam.jpg",
    description:
      "Pigeon stuffed with freekeh and roasted until golden and tender",
    cuisine: "Egyptian",
    level: "Advanced",
    rating: 4.9,
    reviews: 298,
    prepTime: 30,
    cookTime: 60,
    servings: 4,
    ingredients: [
      "4 pigeons, cleaned",
      "2 cups freekeh",
      "3 tablespoons butter",
      "1 onion, diced",
      "1 liter chicken stock",
      "1 teaspoon cinnamon",
      "1 teaspoon cardamom",
      "Salt and pepper",
    ],
    instructions: [
      "Boil the pigeons in stock for 30 minutes.",
      "Cook the freekeh with the onion, butter and spices.",
      "Stuff each pigeon with the freekeh.",
      "Brush with butter and roast at 200°C for 25 minutes.",
      "Serve with the leftover freekeh.",
    ],
    nutrition: {
      calories: "720 kcal",
      protein: "45 g",
      carbs: "55 g",
      fat: "36 g",
    },
    tips: [
      "Keep the broth, it makes a great soup.",
      "Baste the pigeons while roasting.",
    ],
  },
];


var nameElm = document.getElementById("name");
var descElm = document.getElementById("desc");
var levelElm = document.getElementById("level");
var cuisineElm = document.getElementById("cuisine");
var rateElm = document.getElementById("rate");
var reviewsElm = document.getElementById("reviews");
var prepElm = document.getElementById("prep");
var cookElm = document.getElementById("cook");
var servElm = document.getElementById("serv");
var photoElm = document.querySelector(".photo");
var warnElm = document.getElementById("warn");
var saveBtnElm = document.getElementById("save");
var panelElm = document.getElementById("panel");
var tabBtns = document.getElementsByClassName("tab-btn");
var toastElm = document.getElementById("toast");

var currentIndex = -1; 
var currentTab = "ingredients";

// ===== 3) randam number meals=====
function getRandomIndex() {
  var index = Math.floor(Math.random() * meals.length);
  while (index == currentIndex) {
    index = Math.floor(Math.random() * meals.length);
  }
  return index;
}

// ===== 4)=====
function displayTab() {
  var meal = meals[currentIndex];
  var listItems = "";

  if (
    currentTab == "ingredients" ||
    currentTab == "instructions" ||
    currentTab == "tips"
  ) {
    var list = meal[currentTab];
    for (var i = 0; i < list.length; i++) {
      listItems += `<li><em>${i + 1}</em>${list[i]}</li>`;
    }
  } else {
    listItems += `<li class="nutri"><span>Calories</span><b>${meal.nutrition.calories}</b></li>`;
    listItems += `<li class="nutri"><span>Protein</span><b>${meal.nutrition.protein}</b></li>`;
    listItems += `<li class="nutri"><span>Carbs</span><b>${meal.nutrition.carbs}</b></li>`;
    listItems += `<li class="nutri"><span>Fat</span><b>${meal.nutrition.fat}</b></li>`;
  }

  panelElm.innerHTML = `<ul>${listItems}</ul>`;
  panelElm.scrollTop = 0;
}


function changeTab(tabName, btn) {
  currentTab = tabName;
  for (var i = 0; i < tabBtns.length; i++) {
    tabBtns[i].classList.remove("active");
  }
  btn.classList.add("active");
  displayTab();
}

// ===== 6) showmeal=====
function showMeal() {
  currentIndex = getRandomIndex();
  var meal = meals[currentIndex];

  nameElm.textContent = meal.name;
  descElm.textContent = meal.description;
  levelElm.textContent = meal.level;
  cuisineElm.textContent = meal.cuisine;
  rateElm.textContent = meal.rating;
  reviewsElm.textContent = "(" + meal.reviews + " reviews)";
  prepElm.textContent = meal.prepTime + " min";
  cookElm.textContent = meal.cookTime + " min";
  servElm.textContent = meal.servings + " people";
  photoElm.style.backgroundImage = "url(" + meal.image + ")";

  //warn meal.cookTime > 45
  if (meal.prepTime + meal.cookTime > 45) {
    warnElm.classList.add("show");
  } else {
    warnElm.classList.remove("show");
  }

  // saved or not 
  if (meal.isSaved) {
    saveBtnElm.classList.add("on");
  } else {
    saveBtnElm.classList.remove("on");
  }

  displayTab();
}


function saveMeal() {
  var meal = meals[currentIndex];
  if (meal.isSaved) {
    meal.isSaved = false;
    saveBtnElm.classList.remove("on");
    showToast("Removed from saved");
  } else {
    meal.isSaved = true;
    saveBtnElm.classList.add("on");
    showToast("Recipe saved");
  }
}

function shareMeal() {
  showToast("Tonight's dinner: " + meals[currentIndex].name);
}

function showToast(message) {
  toastElm.textContent = message;
  toastElm.classList.add("show");
  setTimeout(function () {
    toastElm.classList.remove("show");
  }, 1500);
}

showMeal();
