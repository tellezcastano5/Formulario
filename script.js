
let empleados = [];

function Empleado(legajo,nombre,apellido,nacimiento,cargo){  //creamos el constructor para crear el codigo mas eficiente y no agregarlos manualmente
    this.legajo = legajo;
    this.nombre = nombre;
    this.apellido = apellido;
    this.nacimiento = nacimiento;
    this.cargo = cargo ;
}

function agregarEmpleado(){  // esta funcion nos va permitir tener el valor que el usuario cargue en el input
    
    let legajo = document.getElementById("legajo").value;  // no queremos el objeto y por eso ponemos value es lo que se agrege en el input
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let nacimiento = document.getElementById("nacimiento").value;
    let cargo = document.getElementById("cargo").value;

    //vamos a generar una instancia del empleado

    let empleado = new Empleado(legajo,nombre,apellido,nacimiento,cargo);  // crear un objeto empleado que responda al formato del constructor
    empleados.push(empleado);

    alert ("Empleado ha sido agregado"); // esto no permitira confirmar que el empleado ha sido agegado
    limpiarCampos(); // despues le digo como se comporta esa funcion

}

function mostrarEmpleados(){
        let listado = '';
        for(empleado of empleados){
            for(let prop in empleado){
                listado = listado + prop.toUpperCase() + " : " + empleado[prop] + " ," //es un metodo para ponerlos en mayuscula
            }
            listado = listado + "\n";  //esto pone un salto de linea cada vez que se agrgega un empleado
        }  
        alert(listado);
}

function limpiarCampos(){
    document.getElementById("legajo").value = " ";
    document.getElementById("nombre").value = "";
    document.getElementById("apellido").value = "";
    document.getElementById("nacimiento").value = "";
    document.getElementById("cargo").value = "";
}

