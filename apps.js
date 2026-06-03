function updateClock() {
    const now = new Date();
    
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
    

    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('date').textContent = now.toLocaleDateString('en-US', options);
    
   
    const currentHour = now.getHours();
    let greetingText = "Good Night";
    if (currentHour >= 5 && currentHour < 12) greetingText = "Good Morning";
    else if (currentHour >= 12 && currentHour < 17) greetingText = "Good Afternoon";
    else if (currentHour >= 17 && currentHour < 21) greetingText = "Good Evening";
    
    document.getElementById('greeting').textContent = greetingText;
}
setInterval(updateClock, 1000);
updateClock();


let timer;
let timeLeft = 25 * 60; 
let isRunning = false;

const timerDisplay = document.getElementById('timer-display');
const btnStart = document.getElementById('btn-start');
const btnStop = document.getElementById('btn-stop');
const btnReset = document.getElementById('btn-reset');

function updateTimerDisplay() {
    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const seconds = String(timeLeft % 60).padStart(2, '0');
    timerDisplay.textContent = `${minutes}:${seconds}`;
}

btnStart.addEventListener('click', () => {
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateTimerDisplay();
            } else {
                clearInterval(timer);
                alert("Focus session finished! Take a break.");
                resetTimer();
            }
        }, 1000);
    }
});

btnStop.addEventListener('click', () => {
    clearInterval(timer);
    isRunning = false;
});

function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    timeLeft = 25 * 60;
    updateTimerDisplay();
}
btnReset.addEventListener('click', resetTimer);

let todos = JSON.parse(localStorage.getItem('todos')) || [];

const todoInput = document.getElementById('todo-input');
const btnAddTodo = document.getElementById('btn-add-todo');
const todoList = document.getElementById('todo-list');

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
}

function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.done ? 'done' : ''}`;
        
        li.innerHTML = `
            <div style="display: flex; gap: 10px; align-items: center;">
                <input type="checkbox" ${todo.done ? 'checked' : ''} onchange="toggleTodo(${index})">
                <span>${todo.text}</span>
            </div>
            <button class="btn-delete" onclick="deleteTodo(${index})">Delete</button>
        `;
        todoList.appendChild(li);
    });
}

btnAddTodo.addEventListener('click', () => {
    const text = todoInput.value.trim();
    if (text) {
        todos.push({ text, done: false });
        todoInput.value = '';
        saveTodos();
    }
});

window.toggleTodo = (index) => {
    todos[index].done = !todos[index].done;
    saveTodos();
};

window.deleteTodo = (index) => {
    todos.splice(index, 1);
    saveTodos();
};

renderTodos();


let links = JSON.parse(localStorage.getItem('links')) || [];

const linkNameInput = document.getElementById('link-name');
const linkUrlInput = document.getElementById('link-url');
const btnAddLink = document.getElementById('btn-add-link');
const linksContainer = document.getElementById('links-container');

function saveLinks() {
    localStorage.setItem('links', JSON.stringify(links));
    renderLinks();
}

function renderLinks() {
    linksContainer.innerHTML = '';
    links.forEach((link, index) => {
        const a = document.createElement('a');
        a.href = link.url;
        a.target = '_blank';
        a.className = 'quick-link';
        a.innerHTML = `
            ${link.name}
            <span class="btn-del-link" onclick="event.preventDefault(); deleteLink(${index});">✕</span>
        `;
        linksContainer.appendChild(a);
    });
}

btnAddLink.addEventListener('click', () => {
    const name = linkNameInput.value.trim();
    let url = linkUrlInput.value.trim();
    
    if (name && url) {

        if (!/^https?:\/\//i.test(url)) {
            url = 'https://' + url;
        }
        links.push({ name, url });
        linkNameInput.value = '';
        linkUrlInput.value = '';
        saveLinks();
    }
});

window.deleteLink = (index) => {
    links.splice(index, 1);
    saveLinks();
};

renderLinks();