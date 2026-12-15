import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './lib/auth'
import Layout from './components/Layout'
import AuthForm from './components/AuthForm'
import Home from './pages/Home'
import CategoryPage from './pages/CategoryPage'
import TitleDetail from './pages/TitleDetail'
import Search from './pages/Search'
import User from './pages/User'
import NotFound from './pages/NotFound'
import './App.css'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<CategoryPage kind="movie" />} />
            <Route path="/anime" element={<CategoryPage kind="anime" />} />
            <Route path="/web-series" element={<CategoryPage kind="web_series" />} />
            <Route path="/title/:id" element={<TitleDetail />} />
            <Route path="/search" element={<Search />} />
            <Route path="/login" element={<AuthForm key="login" mode="login" />} />
            <Route path="/register" element={<AuthForm key="register" mode="register" />} />
            <Route path="/user" element={<User />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  )
}
