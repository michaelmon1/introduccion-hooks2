import Home from "../pages/Home";
import Login from "../pages/Login";
import Materias from "../pages/Materias";
import Notas from "../pages/Notas";
import Perfil from "../pages/Perfil";

export  let routerApp = [
{
    path: "/",
    element: <Login />  
},
{
    path: "/Perfil",
    element: <Perfil/>


},
{
    path: "/Home",
    element: <Home />

},
{
    path: "/Notas",
    element: <Notas/>
},
{
    path: "/Materias",
    element: <Materias />


}
];