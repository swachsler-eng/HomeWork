import './style.css'
import heroImg from './assets/hero.png'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import { setupCounter } from './counter.js'
const header = document.querySelector('#head')
const navBar = document.querySelector('#navBar')
const blog = document.querySelector('#blog')
const blogContent = document.querySelectorAll('.blogContent')
let users = [];
let posts = [];
let comments = [];

async function getData() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
            throw new Error(` ${response.status} - ${response.statusText}`);
        }
        const data = await response.json();
        users = data;
        console.log(data[0]);
        populateBlog(data);
    } catch (e) {
        console.error('Error fetching data:', e);
    }
}
getData();
function populateBlog(data) {
    for (let i = 0; i < data.length; i++) {
        const newBlog = document.createElement("div");
        newBlog.classList.add("blogContent");
        newBlog.dataset.id = i;
        newBlog.innerHTML =
            `
           <h2>${data[i].name}</h2>
           <p>Company: ${data[i].company.name}</p>
           <p>${data[i].company.bs}</p>
           ` ;
        newBlog.addEventListener('click', handleUserClick)
        blog.append(newBlog);
    }
}
async function handleUserClick(e) {

    console.log(`this is ${users[e.currentTarget.dataset.id].name}`)
    console.log(Number(e.currentTarget.dataset.id) + 1)
    try {
        const r = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${Number(e.currentTarget.dataset.id) + 1} `)
        if (!r.ok) {
            throw new Error(`${r.status}-${r.statusText}`)
        }
        posts = await r.json();
        console.log(posts)

    } catch (e) {
        console.error(e)
    }
    blog.innerHTML = '';
    posts.forEach((e, index) => {
        const newPost = document.createElement("div")
        newPost.classList.add("blogContent");
        newPost.dataset.id = e.id;
        console.log(`this is ${newPost.dataset.id}`)
        newPost.innerHTML = `
            <h2>${e.title}</h2>
           <p>${e.body}</p>
          `
        const viewCommentsBtn = document.createElement('button');
        viewCommentsBtn.classList.add('viewCommentsBtn');
        //viewCommentsBtn.addEventListener('click', (e) => { handlePostClick(e,newPost) });
        console.log(newPost)
        viewCommentsBtn.textContent = 'View Comments';

        const commentsBox = document.createElement('div');
        commentsBox.classList.add('comments')
        commentsBox.hidden = true;
        viewCommentsBtn.addEventListener('click', () => toggleComments(newPost.dataset.id, commentsBox, viewCommentsBtn))

        newPost.append(viewCommentsBtn, commentsBox);
        blog.append(newPost);
        // newPost.addEventListener('click', handlePostClick)
    });
}
async function toggleComments(postId, box, btn) {
    if (!box.hasChildNodes()) {
        try {
            const r = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
            if (!r.ok) throw new Error(`${r.status}-${r.statusText}`)
            const comments = await r.json()
            box.innerHTML = comments.map(c => `
                <div class="comment">
                <strong>${c.body}</strong>
                </div>`).join('')
        } catch (e) {
            console.error(e)
            return
        }
    }
        console.log(box.hidden)
        box.hidden = !box.hidden
         console.log(box.hidden)
        btn.textContent = box.hidden ? 'View Comments' : 'Hide Comments'
    }

async function handlePostClick(e, post) {
    console.log(e.currentTarget)

    try {
        const r = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${Number(post.dataset.id) + 1} `)
        if (!r.ok) {
            throw new Error(`${r.status}-${r.statusText}`)
        }
        comments = await r.json();
        console.log(comments)

    } catch (e) {
        console.error(e)
    }
    blog.innerHTML = '';
    comments.forEach((e, index) => {
        const newComment = document.createElement("div")
        newComment.classList.add("blogContent");
        newComment.dataset.id = e.id;
        newComment.innerHTML = `
                <h2>name: ${e.name} id: ${e.id}</h2>

               <p>${e.body}</p>
              `
        blog.append(newComment);
    });

}


navBar.innerHTML = `
<a>Home</a>
<a>About</a>
<a>Contact</a>`;
header.innerHTML = ` <h1>Moishes Blog</h1>`;


