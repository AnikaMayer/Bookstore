function renderCardsTemplate(i) {
    return /*html*/`
        <article class="book_card">
            <header class="header_card">
                <h2>${books[i].name}</h2>
            </header>
            <section id="head_box" class="img_section">
                <img src="../assets/img/book_white.png" alt="">
            </section>
            <section id="info_box" class="info_section">
                <table id="info">
                    <thead>
                        <tr class="price_like">
                            <th>
                                <p>${books[i].price}</p>
                            </th>
                            <th id="like_box${i}" class="like">
                                <p id="like_counter${i}"></p>
                                <button id="like_btn${i}" class="like_button" onclick="changeLikeStatus(${i})">
                                </button>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Autor</td>
                            <td>${books[i].author}</td>
                        </tr>
                        <tr>
                            <td>Erscheinungsjahr</td>
                            <td>${books[i].publishedYear}</td>
                        </tr>
                        <tr>
                            <td>Genre</td>
                            <td>${books[i].genre}</td>
                        </tr>
                    </tbody>
                </table>
            </section>
            <section id="comments_box" class="comment_section">
                <h3>Kommentare</h3>
                <div class="comment_list">
                    <table id="comments${i}">
                    </table>
                </div>
                <span id="input_box" class="input_section">
                    <input id="comment_input${i}" class="write_comment" type="text" placeholder="Schreibe einen Kommentar...">
                    <button id="comment_send" class="send_comment" onclick="sendComment(${i})">
                        <img src="./assets/icons/paperlane.png" alt="send_comment_button">
                    </button>
                </span>
            </section>
        </article>
    `
}

function renderCommentsTemplate(i, index) {
    return /*html*/`
        <tr>
            <td>[${books[i].comments[index].name}]</td>
            <td>${books[i].comments[index].comment}</td>
        </tr>
    `
}

function renderEmptyHeart() {
    return /*html*/`
            <img src="./assets/icons/heart.png" alt="like_button">
        `
}

function renderFullHeart() {
    return /*html*/`
            <img src="./assets/icons/heart_full.png" alt="like_button">
        `
}