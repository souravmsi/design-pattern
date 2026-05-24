import Pizza from "../pizza.js";

class NapoletanaPizza extends Pizza {
    prepare(): void {
        console.log("Preparing Italian style napoletana pizza");
    }
    bake(): void {
        console.log("Baking Italian style napoletana pizza");
    }
    cut(): void {
        console.log("Cutting Italian style napoletana pizza");
    }
    box(): void {
        console.log("Boxing Italian style napoletana pizza");
    }
}

export default NapoletanaPizza;