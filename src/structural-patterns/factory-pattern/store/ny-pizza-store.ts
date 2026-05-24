import CheezePizza from "../pizza/ny/cheeze-pizza";
import PepperoniPizza from "../pizza/ny/pepperoni-pizza";
import NyPizzaType from "../pizza/ny/pizza.enum";
import type Pizza from "../pizza/pizza";
import PizzaStore from "./pizza-store";

class NyPizzaStore extends PizzaStore<NyPizzaType> {
    protected createPizza(type: NyPizzaType): Pizza {
        switch (type) {
            case NyPizzaType.CHEEZE:
                return new CheezePizza();
            case NyPizzaType.PEPPERONI:
                return new PepperoniPizza();
            default:
                throw new Error("Invalid pizza type");
        }
    }
}

export default NyPizzaStore;