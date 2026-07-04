// ================== Variables ==================
let allGames = [];
let gameDetails = {};

const mmorbgbtn = document.getElementById("mmorpg");
const shooterbtn = document.getElementById("shooter");
const sailingbtn = document.getElementById("sailing");
const permadethbtn = document.getElementById("permadeath");
const superherobtn = document.getElementById("superhero");
const pixelbtn = document.getElementById("pixel");

const detailsPartition = document.getElementById("details");
const homePartition = document.getElementById("home");
const closeBtn = document.getElementById("btn-close");
const lodinng = document.querySelector(".loding-page");

// ================== Initial Call ==================
getGames("mmorpg");

// ================== Fetch Games ==================
async function getGames(category) {
  try {
    lodinng.classList.remove("d-none");

    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "ec1806cbe0msh6710ed0d0af7fb3p125ddejsne9da641cb9ca",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    let api = await fetch(
      `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`,
      options
    );
    let data = await api.json();

    lodinng.classList.add("d-none");

    allGames = data;
    displayHome();
  } catch (err) {
    console.error("Error fetching games:", err);
    lodinng.classList.add("d-none");
  }
}

// ================== Fetch Game Details ==================
async function getGameDetails(id) {
  try {
    lodinng.classList.remove("d-none");

    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "ec1806cbe0msh6710ed0d0af7fb3p125ddejsne9da641cb9ca",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    let api = await fetch(
      `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,
      options
    );
    let data = await api.json();

    lodinng.classList.add("d-none");

    gameDetails = data;
    displayDetails();
  } catch (err) {
    console.error("Error fetching game details:", err);
    lodinng.classList.add("d-none");
  }
}

// ================== Display Home (Cards) ==================
function displayHome() {
  let cartona1 = ``;

  for (let i = 0; i < allGames.length; i++) {
    cartona1 += `
      <div class="col-md-3 p-3">
        <div>
          <div data-id="${allGames[i].id}" class="card text-light p-4">
            <div class="img">
              <img class="w-100" src="${allGames[i].thumbnail}" alt="${allGames[i].title}" />
              <div class="layer"></div>
            </div>
            <br />
            <div class="d-flex justify-content-between align-items-center">
              <h5>${allGames[i].title}</h5>
              <div class="sale-btn ps-2 pe-2 rounded-end-1 rounded-start-1">
                Free
              </div>
            </div>
            <p class="disc text-center p-3">${allGames[i].short_description}</p>
            <div class="card-footer p-2 d-flex justify-content-between align-items-center">
              <div class="left-footer rounded-end-1 rounded-start-1">
                <p class="text-light">${allGames[i].genre}</p>
              </div>
              <div class="right-footer ps-1 pe-1 rounded-end-1 rounded-start-1">
                <p class="text-light">${allGames[i].platform}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("cards").innerHTML = cartona1;

  // Attach Event Listeners to cards
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => {
      homePartition.classList.add("d-none");
      detailsPartition.classList.remove("d-none");
      getGameDetails(card.dataset.id);
    });
  });
}

// ================== Display Game Details ==================
function displayDetails() {
  let cartona2 = `
    <div class="col-12 col-md-4">
      <img class="w-100" src="${gameDetails.thumbnail}" alt="${gameDetails.title}" />
    </div>
    <div class="col-12 col-md-8">
      <h3>Title: ${gameDetails.title}</h3>
      <h4>
        Category:
        <span class="rounded-end-1 rounded-start-1 bg-info pe-1 ps-1">
          ${gameDetails.genre}
        </span>
      </h4>
      <h4>
        Platform:
        <span class="rounded-end-1 rounded-start-1 bg-info pe-1 ps-1">
          ${gameDetails.platform}
        </span>
      </h4>
      <h4>
        Publisher:
        <span class="rounded-end-1 rounded-start-1 bg-info pe-1 ps-1">
          ${gameDetails.publisher}
        </span>
      </h4>
      <p class="lead">${gameDetails.short_description}</p>
      <br />
      <a href="${gameDetails.game_url}" target="_blank">
        <button class="btn btn-outline-warning p-2">SHOW GAME</button>
      </a>
    </div>
  `;

  document.getElementById("detailsPartition").innerHTML = cartona2;
}

// ================== Events ==================
closeBtn.addEventListener("click", () => {
  detailsPartition.classList.add("d-none");
  homePartition.classList.remove("d-none");
});

mmorbgbtn.addEventListener("click", () => getGames("mmorpg"));
shooterbtn.addEventListener("click", () => getGames("shooter"));
sailingbtn.addEventListener("click", () => getGames("sailing"));
permadethbtn.addEventListener("click", () => getGames("permadeath"));
superherobtn.addEventListener("click", () => getGames("superhero"));
pixelbtn.addEventListener("click", () => getGames("pixel"));
