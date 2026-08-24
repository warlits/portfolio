export function MenuTriggers() {
    const menuToggle = document.getElementById("menu-toggle");
    menuToggle.addEventListener('change', () => {
        document.body.classList.toggle('menu-open', menuToggle.checked);
    });
    
    
    
    const items = document.querySelectorAll('.item');
    items.forEach((item) => {
        item.addEventListener('click', () => {
            items.forEach(otherTiles => otherTiles.classList.remove('active'));
            item.classList.add('active');
    
            document.body.classList.remove('menu-open');
            menuToggle.checked = false;
            
        });
    });
    
    
    const toggle = document.getElementById("switch");
    
    toggle.addEventListener('change', () =>{
        document.body.classList.toggle('toggled', toggle.checked);
    });
}


/* AUTO EXPAND TOGGLE/DRAG GUIDES ON FIRST LOAD */

window.addEventListener('DOMContentLoaded', () => {
    const brand = document.querySelector('.brand');

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            brand.classList.add('is-active');
        });
    });

    setTimeout(() => {
        brand.classList.remove('is-active');
    }, 2500);
});