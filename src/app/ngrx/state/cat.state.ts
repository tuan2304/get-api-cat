import {CatModel} from '../../models/cat.model';

export interface CatState {
  cats: CatModel[];
  catsDetail: CatModel;
  isloading: boolean;
  error: any;
}
