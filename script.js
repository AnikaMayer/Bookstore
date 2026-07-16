function renderCards() {
    const bookCardRef = document.getElementById("card_section");

    for (let i = 0; i < books.length; i++) {
        
    bookCardRef.innerHTML += renderCardsTemplate(i);
    renderComments(i);

    }
}

function renderComments(i) {
    const commentBoxRef = document.getElementById(`comments${i}`);

    for (let index = 0; index < books[i].comments.length; index++) {
        
    commentBoxRef.innerHTML += /*html*/`
        <tr>
            <td>[${books[i].comments[index].name}]</td>
            <td>${books[i].comments[index].comment}</td>
        </tr>
    `
    }
}