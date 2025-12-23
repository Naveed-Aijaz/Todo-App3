



let MyArr = [];

function createTodo(event) {
    event.preventDefault();
    const input = document.getElementById("todo");
    MyArr.unshift(input.value);
    input.value = "";
    renderTodos();
}

function removeTodo(index) {
    MyArr.splice(index, 1);
    renderTodos();
}

function renderTodos() {
    const result = document.getElementById("result");
    result.innerHTML = "";

    MyArr.forEach((todo, index) => {
        result.innerHTML += `
            <div class="todo-item">
                <span>${todo}</span>
                <button onclick="removeTodo(${index})">🗑</button>
            </div>
        `;
    });
}
