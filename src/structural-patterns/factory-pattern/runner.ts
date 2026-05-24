import NyPizzaType from "./pizza/ny/pizza.enum";
import ItalianPizzaStore from "./store/italian-pizza-store";
import NyPizzaStore from "./store/ny-pizza-store";

function main(type: NyPizzaType): void {
  const nyPizzaStore = new NyPizzaStore();
  nyPizzaStore.orderPizza(type);
}

main("pepperoni" as NyPizzaType);
