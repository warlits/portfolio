const cards = document.querySelectorAll('.card');

let grabPointX = 0;
let grabPointY = 0;
let dragged = null;

cards.forEach((card) => {
    card.addEventListener('pointerdown', (mouseEvent) => {
        card.classList.remove("snapback");
        dragged = card;

        const cardBox = card.getBoundingClientRect();

        grabPointX = mouseEvent.clientX - cardBox.left;
        grabPointY = mouseEvent.clientY - cardBox.top;

        card.setPointerCapture(mouseEvent.pointerId);
    });
});


window.addEventListener('pointermove', (pointerEvent) => {
    if (!dragged) return;

    const parentBox = dragged.offsetParent.getBoundingClientRect();

    const targetX = pointerEvent.clientX - grabPointX - parentBox.left - dragged.offsetLeft;
    const targetY = pointerEvent.clientY - grabPointY - parentBox.top - dragged.offsetTop;

    dragged.style.transform = `translate(${targetX}px, ${targetY}px)`;
});


window.addEventListener('pointerup', () => {
    if (!dragged) return;

    dragged.classList.add("snapback");
    dragged.style.transform = "translate(0px, 0px)";

    dragged = null;
});



const customCursor = document.querySelector('#custom-cursor');

cards.forEach((card) => {
    card.addEventListener('pointerenter', () => {
        customCursor.style.display = "block";
    })

    card.addEventListener('pointerleave', () => {
        customCursor.style.display = "none";
    })

    card.addEventListener('pointermove', (mouseEvent) => {
        customCursor.style.left = mouseEvent.clientX + 12 + "px";
        customCursor.style.top = mouseEvent.clientY + 12 + "px";
    })
})