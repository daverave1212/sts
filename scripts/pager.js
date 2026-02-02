

function showPage(id) {
    const pages = document.querySelectorAll('.page')
    console.log({pages})
    for (const page of pages) {
        page.classList.add('hidden')
    }
    const thePage = document.querySelector('#' + id)
    console.log({thePage})
    thePage.classList.remove('hidden')
}

showPage('Menu')