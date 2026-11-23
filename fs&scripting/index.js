// File System
const fs = require("fs");

const nuevaTarea = "Inflar las ruedad\n";

fs.writeFile("tareas.txt", nuevaTarea, (error) => {
  if (error) {
    console.log("Error creando las tareas", error);
    //Importante para validaciones y para romper el codigo por seguridad y no guardar
    // nada en el backedn
    return;
  }
  console.log("Se ha creado correctamente el fichero de tareas");
});

const otraTarea = "Este se ha apendido\n";

fs.appendFile("tareas.txt", otraTarea, (error) => {
  if (error) {
    console.log("Error creando las tareas", error);
    //Importante para validaciones y para romper el codigo por seguridad y no guardar
    // nada en el backedn
    return;
  }
  console.log("Se ha creado correctamente el fichero de tareas");
});
