import { useState } from "react";
import { FaUpRightFromSquare } from "react-icons/fa6";
import { IoCloseCircleOutline } from "react-icons/io5";

const Project = ({ project_img, project_title, project_year, project_skills, project_description }) =>{
    
    const [IsGrow, setIsGrow] = useState(false);

    return(
        <div className="project-item">
            <div className="project-img-part size-1/3 overflow-hidden rounded-sm"
                style={IsGrow ? { width:'80vh', height:'90vh', transition: 'width,height 0.3s ease-in-out', position:'absolute', top:'-100px'} : {}} 
            >
                <img 
                    className={`project-img object-cover`}             
                    src={project_img} 
                    alt={project_title} 
                />
                <IoCloseCircleOutline className={`${IsGrow ? 'absolute right-0 top-0' : 'hidden' } cursor-pointer text-[#303030]`}
                    title="Réduire" 
                    onClick={() => setIsGrow(!IsGrow)}
                />
                <div 
                    className="grow-btn absolute top-[108px] left-[70px] flex justify-center opacity-0"
                >
                    <FaUpRightFromSquare className={`${!IsGrow ? "size-5 text-[#ccc]" : 'hidden' }`} title="Agrandir" onClick={() => setIsGrow(!IsGrow)}/>
                </div>
            </div>
            <div className="project-description-part">    
                <h3 className="project-title">{project_title} <span>{project_year}</span></h3>
                <div className="project-skills">
                    {project_skills.map((skill, index) => (
                        <span 
                            key={index} 
                            className='skill-tag' 
                            style={{ backgroundColor: getSkillColor(skill) }}
                        >
                            {skill}
                        </span>
                    ))}
                </div>
                <p className="project-description"> 
                    {project_description}
                </p>
            </div>
        </div>
    );

    function getSkillColor(skill) {
        const colors = {
            JavaScript: 'rgba(247, 223, 30, 0.2)',
            ReactJS: 'rgba(97, 218, 251, 0.)',
            CSS: 'rgba(38, 77, 228, 0.2)',
            HTML: 'rgba(227, 76, 38, 0.2)',
            PHP: 'rgba(119, 123, 179, 0.2)',
            WordPress: 'rgba(33, 117, 155, 0.2)',
            MySQL: 'rgba(68, 121, 161, 0.2)',
            JAVA: 'rgba(248, 152, 32, 0.2)',
            JavaFX: 'rgba(44, 62, 80, 0.2)',
            AI: 'rgba(255, 111, 97, 0.2)'
        };
        return colors[skill] || '#ccc';
    }
}
export default Project;

