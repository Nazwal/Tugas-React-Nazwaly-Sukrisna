import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/public'
import PublicLayout from './layouts/public'
import Books from './pages/public/books'

import AdminLayout from './layouts/admin'
import Dashboard from './pages/admin'
import AdminBooks from './pages/admin/books'
import BookCreate from './pages/admin/books/create'

import AdminGenres from './pages/admin/genres'
import GenreCreate from './pages/admin/genres/create'
import AdminAuthors from './pages/admin/authors'
import AuthorCreate from './pages/admin/authors/create'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="books" element={<Books />} />
        </Route>

        {/* AUTH */}
        <Route path="login" element={<h1>Login</h1>} />
        <Route path="register" element={<h1>Register</h1>} />

        {/* ADMIN */}
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />

          {/* BOOKS */}
          <Route path="books">
            <Route index element={<AdminBooks />} />
            <Route path="create" element={<BookCreate />} />
          </Route>

          {/* GENRES */}
          <Route path="genres">
            <Route index element={<AdminGenres />} />
            <Route path="create" element={<GenreCreate />} />
          </Route>

          {/* AUTHORS */}
          <Route path="authors">
            <Route index element={<AdminAuthors />} />
            <Route path="create" element={<AuthorCreate />} />
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
