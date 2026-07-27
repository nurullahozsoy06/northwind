import { Category } from "./category";
import { Responsemodel } from "./responseModel";
export interface categoryResponseModel extends Responsemodel{
    data: Category[];
}
