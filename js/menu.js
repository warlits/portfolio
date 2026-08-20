const menuToggle = document.getElementById("menu-toggle");
const items = document.querySelectorAll('.item');


menuToggle.addEventListener('change', () => {
    document.body.classList.toggle('menu-open', menuToggle.checked);
});



items.forEach((item) => {
    item.addEventListener('click', () => {
        items.forEach(otherTiles => otherTiles.classList.remove('active'));
        item.classList.add('active');

        document.body.classList.remove('menu-open');
        menuToggle.checked = false;
        
    })
})