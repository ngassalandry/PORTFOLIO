import Navigation from "../components/Navigation";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Project from "../components/Project-Card";

const Projects = () => {
    return (
        <div class="page">
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className='absolute bottom-[0px] left-[0px] size-[300px] z-[-1] rounded-[50%] bg-[radial-gradient(circle,_var(--color-projects)_0%_1%,_#471f26_50%,_#0f0f0f_70%_100%)] opacity-65'></div>
                <div className='absolute top-[0px] right-[0px] size-[300px] z-[-1] rounded-[50%] bg-[radial-gradient(circle,_var(--color-projects)_0%_1%,_#471f26_50%,_#0f0f0f_70%_100%)] opacity-65'></div>
            </div>
            <Navigation />
            <div className="body-part">
                <Header name="text-(--color-projects)"/>
                <h1 className="text-center my-10">Projects</h1>
                <section id="projects" className="projects-container">
                    <Project
                        project_img="src\assets\img_proj01.jpeg"
                        project_title="Extension WordPress GuideTV"
                        project_year="2022"
                        project_description="Développement et intégration d'une extension WordPress pour gérer un guide TV sur le site web de la CRTV. Cette extension permet aux administrateurs de saisir, modifier et afficher les programmes télévisés de manière intuitive et conviviale."
                        project_skills={['HTML', 'CSS', 'PHP', 'WordPress', 'MySQL']}
                    />
                    <Project
                        project_img="src\assets\img_proj02.jpeg"
                        project_title="Système de Management de pressing"
                        project_year="2024"
                        project_description="Conception d'une application Windows moderne pour la gestion d'un pressing. L'application offre des fonctionnalités complètes pour gérer les clients, les commandes, les paiements et les stocks de manière efficace."
                        project_skills={['JAVA', 'JavaFX', 'MySQL']}
                    />
                    <Project
                        project_img="src\assets\img_proj03.jpeg"
                        project_title="Plateforme Web de Recherche d'emploi"
                        project_year="2025"
                        project_description="Création d'une plateforme web innovante pour connecter chercheurs d'emploi et employeurs. La plateforme propose des fonctionnalités telles que la création de profils, la recherche d'offres, la candidature en ligne et la gestion des candidatures. Un agent IA y est intégré pour analyser les CV et remplir automatiquement les données des utilisateurs."
                        project_skills={['HTML', 'CSS', 'JavaScript', 'PHP', 'ReactJS', 'MySQL', 'AI']}
                    />
                </section>
                <Footer bgdot='bg-(--color-projects)'/>
            </div>
        </div>
    );
};

export default Projects;