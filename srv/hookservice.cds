using demo from '../db/schema';
service hookservice {

    entity Orders as projection on demo.Orders;

}
