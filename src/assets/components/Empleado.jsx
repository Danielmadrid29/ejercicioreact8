import { useEffect, useState } from "react"
import { agregarEmpleado, obtenerEmpleados } from "../hooks/UselistaEmpleado";
import Swal from "sweetalert2";

const Empleado = () =>{

 const [empleados, setEmpleados] = useState([]);
const [form, setForm] = useState({
nombre: '',
dni: '',
direccion: '',
email: '',



});


useEffect(() =>{
   cargarEmpleados();

}, []);


const cargarEmpleados = async () =>{

try{
const response = await obtenerEmpleados();
setEmpleados(response.data);

}catch(error){

    Swal.fire('Error', 'No se pudieron cargar los empleados', 'error');
}


    
};

const handleChange = (e) =>{
setForm({...form, [e.target.name]: e.target.value});


};

const handleSubmit = async (e) =>{
e.preventDefault();



if(!form.nombre || !form.dni || !form.direccion || !form.email){
Swal.fire('Error', 'Todos los campos son obligatorios', 'warning');
return;

}

try{
await agregarEmpleado(form);
Swal.fire('Exito', 'Empleado agregado', 'success');
cargarEmpleados();

}catch(error){
Swal.fire('Error', 'No se pudo agregar el empleado', 'error');

}



};

return(
<div style={{maxWidth: '600px', margin: 'auto'}} >
<h2>Lista de empleados</h2>

<ul>
{empleados.map((emp) => (
<li>
{emp.nombre} - {emp.dni} - {emp.direccion} - {emp.email}

</li>

))}



</ul>

<h2>Agregar nuevo empleado</h2>
<form >
<div>
<input type="text" name="nombre" value={form.nombre} onChange={handleChange} required/>





</div>
 <div>
<label >DNI:</label>
<input type="text" name="dni" value={form.dni} onChange={handleChange} required />




 </div> 

 <div>
<label>Direccion: </label>
<input type="text" name="direccion" value={form.direccion} onChange={handleChange} required />




 </div>
<div>
<label >Email:</label>
<input type="text" name="email" value={form.email}  onChange={handleChange} required/>



</div>

<button type="submit" style={{marginTop: '10px'}}>Agregar</button>


</form>


</div>






)


} 

export default Empleado