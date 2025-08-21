() => {
  class Car {
    private make: string = "Honda";
    getMake() {
      console.log(this.make);
    }
  }
  const myCar = new Car();
  myCar.getMake();
};
