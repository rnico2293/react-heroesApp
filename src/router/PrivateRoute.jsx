import { useContext, useEffect } from 'react';
import { AuthContext } from '../auth';
import { Navigate, useLocation } from 'react-router-dom';

export const PrivateRoute = ({children}) => {

    const { logged } = useContext(AuthContext);
    const { pathname, search } = useLocation();

    useEffect(() => {
        // "/" solo redirige a /marvel: si se guardara, pisaria la ultima ruta real
        if ( pathname === '/' ) return;

        localStorage.setItem('lastPath', pathname + search);
    }, [ pathname, search ]);

    return (logged)
        ?children
        : <Navigate to="/login"/>
}
