import type Pizza from "../pizza/pizza";

abstract class PizzaStore<T> {
  protected abstract createPizza(type: T): Pizza;

  public orderPizza(type: T): Pizza {
    const pizza = this.createPizza(type);

    pizza.prepare();
    pizza.bake();
    pizza.cut();
    pizza.box();

    return pizza;
  }
}

export default PizzaStore;
