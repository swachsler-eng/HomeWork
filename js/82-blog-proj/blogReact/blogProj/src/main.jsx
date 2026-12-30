import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import './index.css'
import App from './App.jsx'
import Users from './Users.jsx'
import Blogs from './Blogs.jsx'
import Posts from './Posts.jsx'
import Index from './Index.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Index />}></Route>
          <Route path="users" element={<Users />} />
          <Route path="/users/:userId" element={<Blogs />} />
          <Route path="/users/:userId/:postId" element={<Posts />} />
        </Route>
        {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
