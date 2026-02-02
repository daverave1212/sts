
function showCardOnImg(selector, cardName) {
    const img = document.querySelector(selector)
    img.setAttribute('src', cardName)
}