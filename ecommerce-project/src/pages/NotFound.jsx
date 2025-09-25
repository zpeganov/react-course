import { Header } from "../components/Header";
import './NotFound.css'

export function NotFound(){
    return(
        <>
        <Header />
        <div className="not-found">Page Not Found - Error 404</div>
        </>
    );
}
