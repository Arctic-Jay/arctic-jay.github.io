const popover1 = document.getElementById('prj-info-bubble');
const popover2 = document.getElementById('skill-info-bubble');
let hideTimer;

popover1.addEventListener('toggle', (event) => {
    if (event.newState === 'open') {
        // Clear any existing timer if triggered multiple times
        clearTimeout(hideTimer);

        hideTimer = setTimeout(() => {
            popover1.hidePopover();
        }, 3000);
    }
});

popover2.addEventListener('toggle', (event) => {
    if (event.newState === 'open') {
        // Clear any existing timer if triggered multiple times
        clearTimeout(hideTimer);

        hideTimer = setTimeout(() => {
            popover2.hidePopover();
        }, 4000);
    }
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();