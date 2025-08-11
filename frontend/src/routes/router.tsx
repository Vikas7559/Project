import { BrowserRouter, Routes, Route } from "react-router-dom";

// COMPONENTS
import { PageNotFound } from "../components/prompts/page-not-found";

// STATIC LANDING PAGES
import { HomePage } from "@/pages/home";

const AppRouter: React.FC = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />

                <Route path="*" element={<PageNotFound />} />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;