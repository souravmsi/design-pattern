import Pizza from "../pizza.js";

class MargheritaPizza extends Pizza {
    prepare(): void {
        console.log("Preparing Italian style margherita pizza");
    }

    bake(): void {
        console.log("Baking Italian style margherita pizza");
    }

    cut(): void {
        console.log("Cutting Italian style margherita pizza");
    }

    box(): void {
        console.log("Boxing Italian style margherita pizza");
    }
}

export default MargheritaPizza;