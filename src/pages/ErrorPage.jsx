import  {useRouteError} from 'react-router-dom';

const PageError = () => {
    const error = useRouteError()
    console.log(error)
    return(
      <div className='bg-green-300 h-screen w-screen flex flex-col items-center justify-center'>
        <h1>Cette page n'existe pas</h1>
        <p>Jouer à un jeu</p>
    </div>
    )
}

export default PageError;