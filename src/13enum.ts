enum Color {
  Red = "Red",
  Green = "Green",
  Blue = "Blue",
}

function getColorMessage(color: Color): string {
  return `Color seleccionado : ${color}`;
}

const mensaje = getColorMessage(Color.Green);
console.log(mensaje);
