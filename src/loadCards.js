import axios from "axios";

export const colorCategories = {
  WhiteBtn: "w",
  BlueBtn: "u",
  BlackBtn: "b",
  RedBtn: "r",
  GreenBtn: "g",
  MulticolorBtn: "m",
  ColorlessBtn: "colorless",
};

export const typeCategories = {
    CreatureBtn: "t:creature",
    ArtifactBtn: "t:artifact",
    LandBtn: "t=land",
    EnchantmentBtn: "t:enchantment",
    BattleBtn: "t:battle",
    PlaneswalkerBtn: "t:planeswalker",
    InstantBtn: "t:instant",
    SorceryBtn: "t:sorcery"   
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

