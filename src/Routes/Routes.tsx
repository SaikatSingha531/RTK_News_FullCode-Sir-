import { createBrowserRouter } from "react-router-dom"
import Register from "../Pages/Auth/Register";
import Login from "../Pages/Auth/Login";
import Home from "../Pages/Home";
import AdminWrapper from "../components/layout/adminLayout/AdminWrapper";
import UserWrapper from "../components/layout/userLayout/UserWrapper";
import News from "../Pages/Admin/News";
import Users from "../Pages/Admin/Users";
import NewsList from "../Pages/News/NewsList";
import SingleNews from "../Pages/News/SingleNews";
import AdminProtected from "../components/AdminProtected";

const Routes = createBrowserRouter([
    {
        path: "/",
        element: <UserWrapper />,
        children: [
            {
                // path: "/",
                index: true,
                element: <Home />
            },
            {
                path: "/register",
                element: <Register />
            },
            {
                path: "/login",
                element: <Login />
            },
            {
                path: "news",
                element: <NewsList />
            },
            {
                path: "news/:id",
                element: <SingleNews />
            },
        ]
    },
    {
        path: "/admin",
        element: <AdminProtected />,
        children: [
            {
                path: "",
                element: <AdminWrapper />,
                children: [
                    {
                        path: "news",
                        element: <News />
                    },
                    {
                        path: "users",
                        element: <Users />
                    },
                ]
            }
        ]
    },
    // {
    //     path: "*",
    //     element: 
    // }

]);
export default Routes;