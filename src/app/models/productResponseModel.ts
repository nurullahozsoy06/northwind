import { Product } from "./product";
import { Responsemodel } from "./responseModel";
export interface ProductResponseModel extends Responsemodel{
    data: Product[];
    
}