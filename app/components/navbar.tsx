import { Link } from "react-router";

export default function Navbar(){
    return(
        <nav className="navbar">
            <Link to='/'>
            <p className="text-2xl font-medium text-gradient">Resume Analyzer</p>
            </Link>
            <Link to ='/upload' className="primary-button w-fit">
            <p>Upload Resume</p>
            </Link>
        </nav>
    )
}