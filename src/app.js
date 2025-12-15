// Element that displays the current counter value
const counterViewer = document.getElementById('counter');
// Button used to decrease the counter value
const btnDecrement = document.getElementById('btn-decrement');
// Button used to increase the counter value
const btnIncrement = document.getElementById('btn-increment');
// Button used to reset the counter value to zero
const btnReset = document.getElementById('btn-reset');

// Application state
const state = {
    count: 0
}

// Function to update the counter display
function render() {
    counterViewer.textContent = state.count;
}

// Decrement button event listener
btnDecrement.addEventListener('click', () => {
    // Prevent the counter from going below zero
    if (state.count > 0)
        state.count--;
    render();
});

// Increment button event listener
btnIncrement.addEventListener('click', () => {
    // Limit the counter to a maximum of 1000
    if (state.count < 1000)
        state.count++;
    render();
});

// Reset button event listener
btnReset.addEventListener('click', () => {
    // Only reset if the count is not already zero
    if (state.count !== 0)
        state.count = 0;
    render();
});

// Initial render
render();