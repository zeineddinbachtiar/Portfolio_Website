import Head from 'next/head'
import Navbar from '../components/Navbar'
import Masthead from '../components/Masthead'
import Experience from '../components/Experience'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import Leadership from '../components/Leadership'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div>
      <Head>
        <title>Zeineddin Ahmad Bachtiar — Portfolio</title>
        <meta name="description" content="Portfolio of Zeineddin Ahmad Bachtiar, a business operations and data analyst with software engineering experience." />
        <link rel="canonical" href="https://zeineddin-bachtiar.vercel.app/" />
        <meta property="og:title" content="Zeineddin Ahmad Bachtiar — Portfolio" />
        <meta property="og:description" content="Business operations, data analysis, and software engineering projects." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://zeineddin-bachtiar.vercel.app/" />
        <meta property="og:image" content="https://zeineddin-bachtiar.vercel.app/assets/pic_masthead.jpg" />
      </Head>
      <Navbar />
      <main id="main-content" className="main-content" tabIndex={-1}>
        <Masthead />
        <Experience />
        <Projects />
        <Skills />
        <Leadership />
      </main>
      <Footer />
    </div>
  )
}