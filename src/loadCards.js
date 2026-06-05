import axios from "axios";

export const colorCategories = {
  whiteBtn: "w",
  blueBtn: "u",
  blackBtn: "b",
  redBtn: "r",
  greenBtn: "g",
  multicolorBtn: "m",
  colorlessBtn: "colorless",
};

export const typeCategories = {
    creatureBtn: "t:creature",
    artifactBtn: "t:artifact",
    landBtn: "t=land",
    enchantmentBtn: "t:enchantment",
    battleBtn: "t:battle",
    planeswalkerBtn: "t:planeswalker",
    instantBtn: "t:instant",
    sorceryBtn: "t:sorcery"   
}

export async function grabCategory(url) {
    const response = await axios.get(url);
    return {
        cards: response.data.data,
        nextPage: response.data.next_page,
        hasMore: response.data.has_more,
        totalCards: response.data.total_cards,
        totalPages: Math.ceil(response.data.total_cards / 18)
    };
}

