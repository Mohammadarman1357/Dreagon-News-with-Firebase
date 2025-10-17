import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import CategoryNews from "../pages/CategoryNews";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout></HomeLayout>,
        children: [
            {
                path: "",
                element: <Home></Home>
            },
            {
                path:'/category/:id',
                element:<CategoryNews></CategoryNews>
            }
        ]
    },
    {
        path: '/auth',
        element: <h3>Authentication Layout</h3>
    },
    {
        path: '/news',
        element: <h3>News Layout</h3>
    },
    {
        path: '/*',
        element: <h3>Error 404</h3>
    }
])

export default router;