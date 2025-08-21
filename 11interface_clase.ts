interface Shape {
  area(): number;
}

class Circle implements Shape {
  radio: number;

  constructor(radio: number) {
    this.radio = radio;
  }
  area() {
    const area = Math.PI * this.radio ** 2;
    return area;
  }
}
