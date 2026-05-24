import MargheritaPizza from "../pizza/italian/margherita-pizza";
import NapoletanaPizza from "../pizza/italian/napoletana-pizza";
import PizzaStore from "./pizza-store";
import type Pizza from "../pizza/pizza";
import ItalianPizzaType from "../pizza/italian/pizza.enum";

class ItalianPizzaStore extends PizzaStore<ItalianPizzaType> {
    protected createPizza(type: ItalianPizzaType): Pizza {
        switch (type) {
            case ItalianPizzaType.NAPOLETANA:
                return new NapoletanaPizza();
            case ItalianPizzaType.MARGHERITA:
                return new MargheritaPizza();
            default:
                throw new Error("Invalid pizza type");
        }
    }
}

export default ItalianPizzaStore;