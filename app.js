let form = document.querySelector('form');
let ul = document.querySelector('ul');
let input = document.querySelector("input")

const addTodo = (e) => {
    e.preventDefault()
    let li = document.createElement('li')
     li.innerText = input.value
    li.className = 'list-group-item'
    let dltBtn = document.createElement('button')
    dltBtn.innerText = 'Delete'
    dltBtn.className = 'btn btn-danger'
    li.appendChild(dltBtn)
    ul.appendChild(li)
    console.log(li)

    form.reset();
}
form.addEventListener("submit",addTodo);


// remove todo

const removeTodo = (e) => {
    if( e.target.className === 'btn btn-danger') {
        ul.removeChild(e.target.parentElement);
    }
}

ul.addEventListener("click" , removeTodo);