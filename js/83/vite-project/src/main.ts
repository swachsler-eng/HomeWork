import './style.css'
const app = document.querySelector<HTMLDivElement>('#app')!;


let count: number=0;
const leter = 'a';
const btn = document.createElement('button')
btn.innerHTML=`click me ${count} times`
app.append(btn)
// app.innerHTML = `<button id="btn" >Click me ${count}</button>`

btn.addEventListener('click', () => { count++; btn.textContent=`click me ${count} times`})
