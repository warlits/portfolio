const cards = document.querySelectorAll('.card');

let grabPointX = 0;
let grabPointY = 0;
let dragged = null;



cards.forEach((card) => {
    const wrapper = card.closest('.drag-wrapper');

    card.addEventListener('pointerdown', (mouseEvent) => {
        card.classList.remove("snapback");
        dragged = wrapper;

        const cardBox = card.getBoundingClientRect();
        grabPointX = mouseEvent.clientX - cardBox.left;
        grabPointY = mouseEvent.clientY - cardBox.top;

        card.setPointerCapture(mouseEvent.pointerId);

    });

    card.addEventListener('pointerenter', () => {
        if (!dragged) card.classList.add("hovered");
    });
    card.addEventListener('pointerleave', () => {
        card.classList.remove("hovered");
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
const guideContent = document.querySelector('.guide-content');
const headlineComment = document.querySelector('.headline-comment');

cards.forEach((card) => {
    card.addEventListener('pointerenter', () => {
        customCursor.style.display = "none";

    })

    card.addEventListener('pointerleave', () => {
        customCursor.style.display = "none";
    })

    card.addEventListener('pointermove', (mouseEvent) => {
        customCursor.style.left = mouseEvent.clientX + 12 + "px";
        customCursor.style.top = mouseEvent.clientY + 12 + "px";
    })
})

cards.forEach((card) => {
    card.addEventListener('pointerenter', () => {
        customCursor.style.display = "block";
        guideContent.style.display = "grid";
        headlineComment.style.opacity = 1;
        document.body.classList.add('outlined');
    });

    card.addEventListener('pointerleave', () => {
        customCursor.style.display = "none";
        document.body.classList.remove('outlined');
    });

    card.addEventListener('pointerdown', () => {
        customCursor.style.display = "block";
        guideContent.style.display = "none";
        headlineComment.style.opacity = 0;
        document.body.classList.add('held');
        document.body.classList.add('outlined');
    });

    card.addEventListener('pointerup', () => {
        customCursor.style.display = "none";
        guideContent.style.display = "grid";
        headlineComment.style.opacity = 1;
        document.body.classList.remove('held');
    })

    card.addEventListener('pointermove', (mouseEvent) => {
        onHoverCursor.style.left = mouseEvent.clientX + 12 + "px";
        onHoverCursor.style.top = mouseEvent.clientY + 12 + "px";
    });
})


/* AUTO EXPAND TOGGLE/DRAG GUIDES ON FIRST LOAD */

window.addEventListener('DOMContentLoaded', () => {
    const headline = document.querySelector('.headline');

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            headline.classList.add('is-active');
        });
    });

    setTimeout(() => {
        headline.classList.remove('is-active');
    }, 2500);
});
