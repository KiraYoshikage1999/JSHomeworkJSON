let buttonSearch = document.getElementById("formButton");

const apiKey = "579a81e3"

const searchBtn = document.getElementById("searchBtn");
const movieContainer = document.getElementById("movieContainer");
const cardsWrapper = document.getElementById("cardsWrapper");
const paginationDiv = document.getElementById("pagination");

let movies = [];      
let currentPage = 1;   
const perPage = 3; 


async  function GetData() {
    const title = document.getElementById("titleInput").value.trim();
    const type = document.getElementById("typeInput").value;

    const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${title}&type=${type}`;

    let data = await fetch(url);
    let dataJson = await data.json();
    console.log("Getting info from Date Base successfuly complete");
    return dataJson;

    let movies = dataJson.Search;

    movieContainer.hidden = false;
    paginationDiv.hidden = false;

    renderCards();
    renderPagination();
}

function renderCards() {
    cardsWrapper.innerHTML = "";

    const start = (currentPage - 1) * perPage;
    const end = start + perPage;

    const pageItems = movies.slice(start, end);

    pageItems.forEach(m => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${m.Poster !== 'N/A' ? m.Poster : 'https://via.placeholder.com/100x150'}">
            <h4>${m.Type}</h4>
            <h3>${m.Title}</h3>
            <p>${m.Year}</p>
            <button>Details</button>
        `;

        cardsWrapper.appendChild(card);
    });
}

function renderPagination() {
    paginationDiv.innerHTML = "";

    const totalPages = Math.ceil(movies.length / perPage);

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.textContent = i;

        if (i === currentPage) {
            btn.classList.add("activePage");
        }

        btn.addEventListener("click", () => {
            currentPage = i;
            renderCards();
            renderPagination();
        });

        paginationDiv.appendChild(btn);
    }
}

searchBtn.addEventListener("click", searchMovies);


// buttonSearch.addEventListener('click', function(e) {
//     // let title = document.getElementById("titleInput");
//     // let type = document.getElementById("typeInput");

    


// })