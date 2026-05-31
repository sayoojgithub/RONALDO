// import React from 'react'
// import Header from '../components/Header/Header'
// import Footer from '../components/Footer/Footer'
// import Routers from '../routes/Routers'
// const Layout = () => {
//   return <>
//     <Header/>
//     <main>
//         <Routers/>
//     </main>
//     <Footer/>
//   </>
// }

// export default Layout
import React from "react"
import { useLocation } from "react-router-dom"
import Header from "../components/Header/Header"
import Footer from "../components/Footer/Footer"
import Routers from "../routes/Routers"
import ScrollToTop from "../components/ScrollToTop"
const Layout = () => {
  const location = useLocation()

  const isAdminRoute = location.pathname.startsWith("/admin")

  return (
    <>
    <ScrollToTop />
      {!isAdminRoute && <Header />}

      <main>
        <Routers />
      </main>

      {!isAdminRoute && <Footer />}
    </>
  )
}

export default Layout