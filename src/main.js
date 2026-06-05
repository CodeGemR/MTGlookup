import axios from 'axios';
import { grabCategory, colorCategories,typeCategories } from './loadCards.js';
import "./style.css";
import { renderCards } from './renderCards.js';
const currentFilters = document.getElementById("currentFilt")
const colorBtn = document.getElementById("categoryColor")
const typeBtn = document.getElementById("categoryType")

const cardShow = document.getElementById("cards")
let nextPageUrl = null;
let isLoading = false;
let allCards = [];
let currentPage = 1;
const cardsPerPage = 18;

const activeFilters = new Set()



async function loadCategory(id) {
    const colors = [];
    const types = [];
    for(const filter of activeFilters){
       if(filter in colorCategories){
        colors.push(colorCategories[filter])
       }
       if(filter in typeCategories){
        types.push(typeCategories[filter])
       }
    }
    
    let queryParts = [];

    if(colors.length === 1){
        queryParts.push(`ci:${colors[0]}`)
    }else if(colors.length > 1){
        queryParts.push(`c=${colors.join("")}`)
    }
    queryParts.push(...types);
    const query = queryParts.join(" ");
    console.log(query)
    const url = `https://api.scryfall.com/cards/search?q=${encodeURIComponent(query)}`;
    const cards = await grabCategory(url)
    allCards = cards.cards;
    console.log(allCards)
    console.log(url)
    currentPage = 1;
    nextPageUrl = cards.nextPage;
    console.log(nextPageUrl)
    console.log(activeFilters)
    showPage(currentPage)
}

function updateFilters(){
    if(activeFilters.size === 0){
        currentFilters.textContent = "Current Filters :"
    }else{
        currentFilters.textContent = `Current Filters : ${[...activeFilters].join(" ")}`;
    }
}

document.getElementById("categoryColor").addEventListener("click", async (e) => {
    const button = e.target.closest("button");
    if (!button) return;

    if(activeFilters.has(button.id)){
        activeFilters.delete(button.id);
        button.classList.remove("active")
    } else {
        activeFilters.add(button.id);
        button.classList.add("active")
    }
    if(activeFilters.size === 0){
        cardShow.replaceChildren()
        currentFilters.replaceChildren()
        console.log(activeFilters)
        console.log(nextPageUrl)
        nextPageUrl = null;
        allCards = [];
        currentPage = 1;
    } else{
        loadCategory()
    }
    updatePageSelect()
    updateFilters()
});

document.getElementById("categoryType").addEventListener("click", async (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    if(activeFilters.has(button.id)){
        activeFilters.delete(button.id);
        button.classList.remove("active")
    } else {
        activeFilters.add(button.id);
        button.classList.add("active")
    }

    if(activeFilters.size === 0){
        cardShow.replaceChildren()
        nextPageUrl = null;
        allCards = [];
        currentPage = 1;
    } else{
        loadCategory()
        
    }
    updatePageSelect()
});

document.getElementById("nextBtn").addEventListener("click", async () => {
    currentPage++;
    await loadEnoughCards();
    const maxPages = Math.ceil(allCards.length / cardsPerPage);
    if(currentPage > maxPages){
        currentPage = maxPages;
        return;
    }
    showPage(currentPage);
});
document.getElementById("prevBtn").addEventListener("click", () => {
   if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
    }
});

function showPage(page) {
    cardShow.replaceChildren();

    const start = (page - 1) * cardsPerPage;
    const end = start + cardsPerPage;

    renderCards(allCards.slice(start, end));
    updatePageSelect()
}

function updatePageSelect(){
    const select = document.getElementById("pageSelect")
    const maxPages = Math.ceil(allCards.length / cardsPerPage)
    select.replaceChildren();
    for (let i = 1; i <= maxPages; i++){
        const option = document.createElement("option")
        option.value = i;
        option.textContent = `Page ${i}`;
        select.appendChild(option)
    }
    select.value = currentPage;
}

document.getElementById("pageSelect").addEventListener("change", (e) => {
    currentPage = Number(e.target.value);
    showPage(currentPage);
});

async function loadEnoughCards() {
    const neededCards = currentPage * cardsPerPage;
    while (allCards.length < neededCards && nextPageUrl && !isLoading) {
    isLoading = true;
    const cards = await grabCategory(nextPageUrl);
    allCards.push(...cards.cards);
    nextPageUrl = cards.nextPage;
    isLoading = false;
    
}}

document.getElementById("clearFilt").addEventListener("click", (e) => {
    currentFilters.textContent = "Current Filters :"
    activeFilters.clear();
    cardShow.replaceChildren()
    nextPageUrl = null;
    allCards = [];
    currentPage = 1;
    document.querySelectorAll(".active").forEach(btn => {
        btn.classList.remove("active");
    });
})