import {createAction, props} from '@ngrx/store';
import { CatModel } from '../../models/cat.model';

export const getAllCats = createAction('[Cat] Get All Cats');
export const getAllCatsSuccess = createAction(
  '[Cat] Get All Cats Success',
  props<{ cats: CatModel[] }>()
);
export const getAllCatsFailure = createAction(
  '[Cat] Get All Cats Failure',
  props<{ error: any }>()
);
export const getCatDetail = createAction(
  '[Cat] Get CatDetail',
  props<{ id: string }>()
);export const getCatDetailSuccess = createAction(
  '[Cat] Get CatDetail Success',
  props<{ cat: CatModel}>()
);
export const getCatDetailFailure = createAction(
  '[Cat] Get CatDetail Failure',
  props<{ error: any }>()
)
