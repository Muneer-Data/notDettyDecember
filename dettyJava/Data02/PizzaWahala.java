public class PizzaWahala {
    public int calculateBoxes(int people, int slicesPerBox) {
        return (int) Math.ceil((double) people / slicesPerBox);
    }
    public int calculateLeftover(int people, int slicesPerBox) {
        int boxes = calculateBoxes(people, slicesPerBox);
        return (boxes * slicesPerBox) - people;
    }
    public int calculatePrice(int boxes, int pricePerBox) {
        return boxes * pricePerBox;
    }
    public static void main(String[] args) {
        PizzaWahala pizzaWahala = new PizzaWahala();
        int people = 10;
        int slicesPerBox = 8;
        int pricePerBox = 15;

        int boxesNeeded = pizzaWahala.calculateBoxes(people, slicesPerBox);
        int leftoverSlices = pizzaWahala.calculateLeftover(people, slicesPerBox);
        int totalPrice = pizzaWahala.calculatePrice(boxesNeeded, pricePerBox);

        System.out.println("Boxes needed: " + boxesNeeded);
        System.out.println("Leftover slices: " + leftoverSlices);
        System.out.println("Total price: $" + totalPrice);
    }
}