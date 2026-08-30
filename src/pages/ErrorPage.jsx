import  {useRouteError} from 'react-router-dom';

const PageError = () => {
    const error = useRouteError()
    console.log(error)
    return (
      <div className="bg-red-500 h-screen w-screen flex flex-col items-center justify-center text-white">
      <h1 className="text-6xl font-bold mb-4">Erreur 404</h1>
      <p className="text-xl mb-8">Oups ! La page que vous cherchez n'existe pas.</p>
      <a
        href="/"
        className="bg-white text-red-500 px-6 py-3 rounded-lg shadow-md hover:bg-gray-200 transition"
      >
        Retour à l'accueil
      </a>
      </div>
    )
}

export default PageError;