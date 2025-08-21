(() => {
  class Car {
    make: string = "[make]";

    drive() {
      console.log(`Driving a ${this.make}`);
    }
  }

  const myCar = new Car();
  myCar.drive();
})();
