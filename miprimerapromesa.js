function saludar(nombre) {
  return new Promise((resolve, reject) => {

    setTimeout(() => {

      if (nombre === "Yennifer") {
        resolve("Hola Yennifer, bienvenida");
      } else {
        reject("No te conozco");
      }

    }, 2000);

  });
}

saludar("Yennifer")
  .then((mensaje) => {
    console.log(mensaje);
  })
  .catch((error) => {
    console.error(error);
  });
  