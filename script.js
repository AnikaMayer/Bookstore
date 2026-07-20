function init() {
    renderCards();
    getFromLocalStorage();
}

function renderCards() {
    const bookCardRef = document.getElementById("card_section");

    for (let i = 0; i < books.length; i++) {
        bookCardRef.innerHTML += renderCardsTemplate(i);
        renderComments(i);
        renderLike(i);
        numberToEuro(i);
    }
}

function renderComments(i) {
    const commentBoxRef = document.getElementById(`comments${i}`);
    const emptyCommentRef = document.getElementById(`empty_comment${i}`);
    commentBoxRef.innerHTML = "";
    emptyCommentRef.innerHTML = "";

    if (books[i].comments.length === 0) {
        emptyCommentRef.innerHTML = renderEmptyCommentsTemplate(i);
    } else {
        for (let index = 0; index < books[i].comments.length; index++) {
            commentBoxRef.innerHTML += renderCommentsTemplate(i, index);
        }
    }
}

function sendComment(i) {
    const commentInputRef = document.getElementById(`comment_input${i}`);
    const nameInput = "Guest";
    const commentInput = commentInputRef.value;
    if (commentInput == "") {
        return;
    } else {
        books[i].comments.unshift({
            name: nameInput,
            comment: commentInput,
        });
    }
    renderComments(i);
    commentInputRef.value = "";
    saveToLocalStorage(i);
}

function renderLike(i) {
    const likeButtonRef = document.getElementById(`like_btn${i}`);
    const likeBoxRef = document.getElementById(`like_counter${i}`);
    likeBoxRef.innerHTML = "";

    if (books[i].liked === true) {
        likeBoxRef.innerHTML = books[i].likes;
        likeButtonRef.innerHTML = renderFullHeartTemplate();
    } else {
        likeBoxRef.innerHTML = books[i].likes;
        likeButtonRef.innerHTML = renderEmptyHeartTemplate();
    }
}

function changeLikeStatus(i) {
    const likeInputRef = document.getElementById(`like_counter${i}`);

    if (books[i].liked === true) {
        books[i].liked = false;
        books[i].likes--;
    } else {
        books[i].liked = true;
        books[i].likes++;
    }
    renderLike(i);
    saveToLocalStorage(i);
}

function numberToEuro(i) {
    const priceRef = document.getElementById(`price_currency${i}`);
    const price = books[i].price;
    const priceFormat = price.toLocaleString("de-DE", {
        style: "currency",
        currency: "EUR",
    });
    priceRef.innerHTML = priceFormat;
}

function saveToLocalStorage(i) {
    localStorage.setItem(`likes${i}`, JSON.stringify(books[i].likes));
    localStorage.setItem(`liked${i}`, JSON.stringify(books[i].liked));
    localStorage.setItem(`comments${i}`, JSON.stringify(books[i].comments));
}

function getFromLocalStorage() {
    for (let i = 0; i < books.length; i++) {
        const booksLikesSaved = JSON.parse(localStorage.getItem(`likes${i}`));
        const booksLikedSaved = JSON.parse(localStorage.getItem(`liked${i}`));
        const booksCommentsSaved = JSON.parse(localStorage.getItem(`comments${i}`));

        if (booksCommentsSaved == null) {
            renderComments(i);
        } else {
            books[i].likes = booksLikesSaved;
            books[i].liked = booksLikedSaved;
            books[i].comments = booksCommentsSaved;
            renderComments(i);
            renderLike(i);
        }
    }
}
