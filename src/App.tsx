import './App.css'
import { ThemeProvider } from '@emotion/react'
import { mytheme } from './mytheme'
import { CssBaseline } from '@mui/material'
import Header from './components/header/Header'
import Footer from './components/footer/Footer'
import PageContent from './components/pagecontent/PageContent'

export default function App() {

  return (
    <main className='mypage'>
      <ThemeProvider theme={mytheme}>
        <Header />
        <PageContent />
        <Footer />
        <CssBaseline />
      </ThemeProvider>
    </main>

  )
}