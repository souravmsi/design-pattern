import Pizza from "../pizza";

class PepperoniPizza extends Pizza {
  prepare(): void {
    console.log("Preparing NY style pepperoni pizza");
  }
  bake(): void {
    console.log("Baking NY style pepperoni pizza");
  }
  cut(): void {
    console.log("Cutting NY style pepperoni pizza");
  }
  box(): void {
    console.log("Boxing NY style pepperoni pizza");
  }
}

export default PepperoniPizza;
