function renderCardsTemplate(i) {
    return /*html*/ `
        <article class="book_card">
            <header class="header_card">
                <h2>${books[i].name}</h2>
            </header>
            <section id="head_box" class="img_section">
                <img src="./assets/img/book_white_medium.png" alt="white_book_img">
            </section>
            <section id="info_box" class="info_section">
                <div class="price_like">
                    <p id="price_currency${i}">${books[i].price}</p>
                    <div id="like_box${i}" class="like">
                        <p id="like_counter${i}"></p>
                        <button aria-label="like vergeben" id="like_btn${i}" class="like_button" onclick="changeLikeStatus(${i})"></button>
                    </div>
                </div>
                <table aria-label="Allgemeine Infos" id="info">
                    <tbody>
                        <tr>
                            <th scope="row">Autor</th>
                            <td>: ${books[i].author}</td>
                        </tr>
                        <tr>
                            <th scope="row">Erscheinungsjahr</th>
                            <td>: ${books[i].publishedYear}</td>
                        </tr>
                        <tr>
                            <th scope="row">Genre</th>
                            <td>: ${books[i].genre}</td>
                        </tr>
                    </tbody>
                </table>
            </section>
            <section id="comments_box" class="comment_section">
                <h3>Kommentare</h3>
                <div class="comment_list">
                    <div id="empty_comment${i}" class="empty_comments"></div>
                    <table>
                        <tbody id="comments${i}"></tbody>
                    </table>
                </div>
                <span id="input_box" class="input_section">
                    <input aria-label="Kommentar schreiben" id="comment_input${i}" class="write_comment" type="text" placeholder="Schreibe einen Kommentar...">
                    <button aria-label="Kommentar senden" id="comment_send" class="send_comment" onclick="sendComment(${i})">
                        <img src="./assets/icons/paperlane.png" alt="send_comment_button">
                    </button>
                </span>
            </section>
        </article>
    `;
}

function renderCommentsTemplate(i, index) {
    return /*html*/ `
        <tr>
            <th scope="row">[${books[i].comments[index].name}]</th>
            <td>: ${books[i].comments[index].comment}</td>
        </tr>
    `;
}

function renderEmptyCommentsTemplate(i) {
    return /*html*/ `
            <p>Verfasse jetzt den ersten Kommentar!</p>
        `;
}

function renderEmptyHeartTemplate() {
    return /*html*/ `
            <img src="./assets/icons/heart.png" alt="like_button_empty">
        `;
}

function renderFullHeartTemplate() {
    return /*html*/ `
            <img src="./assets/icons/heart_full.png" alt="like_button_full">
        `;
}
