export default class ShoppingItem {
    type: string;
    count: number;
    price: number;
    id: string;

    constructor(type: string, count: number, price: number, id: string) {
        this.type = type;
        this.count = count;
        this.price = price;
        this.id = id;
    }
}
