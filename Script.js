const next = document.querySelector('.next');
const back = document.querySelector('.back');
let container = document.querySelector('.conteiner');
let list = document.querySelector('.conteiner .list');
let thumb = document.querySelector('.conteiner .thumb');

next.addEventListener('click', () => {
    moveItemsOnClick('next');
});

back.addEventListener('click', () => {
    moveItemsOnClick('back');
})

function moveItemsOnClick(type) {

    let listItems = document.querySelectorAll('.list .list-item');
    let thumbItems = document.querySelectorAll('.thumb .thumb-item');

    if( type === 'next') {
        list.appendChild(listItems[0]);
        thumb.appendChild(thumbItems[0]);
        container.classList.add('next');
    } else if( type === 'back') {
        list.prepend(listItems[listItems.length - 1]);
        thumb.prepend(thumbItems[thumbItems.length - 1]);
        container.classList.add('back');
    }

    setTimeout( () => {
        container.classList.remove('next');
        container.classList.remove('back');
    }, 3000);

}