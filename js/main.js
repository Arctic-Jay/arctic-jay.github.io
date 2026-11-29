const popover = document.getElementById('info-bubble');
let hideTimer;

popover.addEventListener('toggle', (event) => {
    if (event.newState === 'open') {
        // Clear any existing timer if triggered multiple times
        clearTimeout(hideTimer);

        hideTimer = setTimeout(() => {
            popover.hidePopover();
        }, 3000);
    }
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();