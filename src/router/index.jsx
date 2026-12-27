import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import App from "../App";
import DesignPage from "../pages/DesignPage";
import WebPage from "../pages/WebPage";
import NotFound from "../pages/NotFound";

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout/>,
        children: [
            {
                index: true,
                element: <App/>
            },
            {
                path: 'design',
                element: <DesignPage/>
            },
            {
                path: 'web',
                element: <WebPage/>
            },
        ]
    },
    {
        path: "*",
        element: <NotFound />,
    },
])

export default router;