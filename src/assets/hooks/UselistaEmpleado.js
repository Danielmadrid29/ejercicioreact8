import axios from "axios";

const base_URl = 'https://674c84c054e1fca9290cd05f.mockapi.io/api/examen/empleado';

export const obtenerEmpleados = () =>{
return axios.get(base_URl);


};

export const agregarEmpleado = (empleado) =>{
return axios.post(base_URl, empleado);

}