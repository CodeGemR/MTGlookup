export function renderCards(cardsArray) {
    const cardContainer = document.getElementById("cards");

    cardsArray.forEach(card => {
        let imageUrl = null;
        if (card.image_uris) {
            imageUrl = card.image_uris.normal;
        }else if (card.card_faces?.length > 0) {
            imageUrl = card.card_faces[0]?.image_uris?.normal;
        }

        if (!imageUrl) return;

        const img = document.createElement("img");
        img.src = imageUrl;
        img.alt = card.name;

        if (card.type_line?.toLowerCase().includes("battle")) {
            img.classList.add("battleCard");
        }
        cardContainer.appendChild(img);
    });
}