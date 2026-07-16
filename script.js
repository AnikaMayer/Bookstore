function renderCards() {
    const bookCardRef = document.getElementById("card_section");

    for (let i = 0; i < books.length; i++) {
    bookCardRef.innerHTML += renderCardsTemplate(i);
    renderComments(i);
    }
}

function renderComments(i) {
    const commentBoxRef = document.getElementById(`comments${i}`);
    commentBoxRef.innerHTML = "";
    for (let index = 0; index < books[i].comments.length; index++) {
    commentBoxRef.innerHTML += renderCommentsTemplate(i, index);
    }
}

function sendComment(i) {
    let nameInputRef = "Guest";
    let commentInputRef = document.getElementById(`comment_input${i}`);
    let nameInput = nameInputRef;
    let commentInput = commentInputRef.value;
    if(commentInput == ""){
        return
    } else{
        books[i].comments.unshift({
          "name": nameInput,
          "comment": commentInput
        },);
    }
    renderComments(i);
    nameInputRef = "";
    commentInputRef.value = "";
}