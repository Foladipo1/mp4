import { Link } from "react-router";

export default function nav(){
    return(
        <nav>
            <ul>
                <li><Link to="index.html">Home</Link></li>
                <li><Link to="skills.html">Skills and Achievements</Link></li>
                <li><Link to="projects.html">Projects</Link></li>
                <li><Link to="research.html">Research</Link></li>
                <li><Link to="education.html">Education</Link></li>
                <li><Link to="experience.html">Experience</Link></li>
                <li><Link to="hobbies.html">Hobbies</Link></li>
            </ul>
        </nav>
    )
}