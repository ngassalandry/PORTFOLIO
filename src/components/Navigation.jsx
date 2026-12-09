import { BiHomeSmile } from 'react-icons/bi';
import { FaRegUser } from 'react-icons/fa';
import { AiOutlineFundProjectionScreen } from 'react-icons/ai';
import { NavLink } from 'react-router-dom';
import { AiOutlineSafetyCertificate } from "react-icons/ai";

const Navigation =()=>{
    return(
        <nav className='fixed h-20px left-0 top-0 h-full p-1 border-1 backdrop-blur-[5px] border-[rgba(255,255,255,0.1)] z-10'> 
            <ul className='text-[12px] h-full flex flex-col items-center justify-center gap-5'>
                <li>
                    <NavLink to="/"><BiHomeSmile className='hover:text-(--color-home) hover:blur-[0.5px]'/></NavLink>
                </li>
                <li>
                    <NavLink to="/about"><FaRegUser className='hover:text-(--color-about) hover:blur-[0.5px]' /></NavLink>
                </li>
                <li>
                    <NavLink to="/projects"><AiOutlineFundProjectionScreen className='hover:text-(--color-projects) hover:blur-[0.5px]' /></NavLink>
                </li>
                <li>
                    <NavLink to="/certifs"><AiOutlineSafetyCertificate className='hover:text-(--color-certifs) hover:blur-[0.5px]' /></NavLink>
                </li>
            </ul>
        </nav>
    );
}

export default Navigation;