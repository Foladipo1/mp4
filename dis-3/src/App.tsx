import './App.css'
import {createBrowserRouter, Route, RouterProvider, Routes} from "react-router";
import Header from './components/Header'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './components/mains/Home'
import Education from './components/mains/Education'
import Experience from './components/mains/Experience'
import Projects from './components/mains/Projects'
import Research from './components/mains/Research'
import Skills from './components/mains/Skills'
import Hobbies from './components/mains/Hobbies'


function Root(){
    return (
        <>
            <Header/>
            <Nav/>
                <Routes>
                    <Route
                        path={'/'}
                        element={<Home/>}
                    />

                    <Route
                        path={'education.html'}
                        element={<Education/>}
                    />

                    <Route
                        path={'experience.html'}
                        element={<Experience/>}
                    />
                    <Route
                        path={'projects.html'}
                        element={<Projects/>}
                    />
                    <Route
                        path={'skills.html'}
                        element={<Skills/>}
                    />

                    <Route
                        path={'hobbies.html'}
                        element={<Hobbies/>}
                    />

                    <Route
                        path={'research.html'}
                        element={<Research/>}
                    />
                </Routes>
            <Footer/>

        </>
    )
}

const router = createBrowserRouter(
    [{path:"*",Component:Root}]
)


export default function  App() {


return(
    <>
        <RouterProvider router={router}></RouterProvider>
    </>
)
}


