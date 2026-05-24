import Pizza from "../pizza";

class CheezePizza extends Pizza {
  prepare(): void {
    console.log("Preparing NY style cheeze pizza");
  }

  bake(): void {
    console.log("Baking NY style cheeze pizza");
  }

  cut(): void {
    console.log("Cutting NY style cheeze pizza");
  }

  box(): void {
    console.log("Boxing NY style cheeze pizza");
  }
}

export default CheezePizza;
