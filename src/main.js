const btn = document.getElementById('add');
const container = document.getElementById('container');
const clear = document.getElementById('clear');

async function fetchCount() {
    const res = await fetch('/api/count');
    const data = await res.json();
    container.innerText = data.value;
}

btn.addEventListener('click', async () => {
    const res = await fetch('/api/increment', { method: 'POST' });
    const data = await res.json();
    container.innerText = data.value;
});

clear.addEventListener('click', async () => {
    const res = await fetch('/api/reset', { method: 'POST' });
    const data = await res.json();
    container.innerText = data.value;
});

fetchCount();