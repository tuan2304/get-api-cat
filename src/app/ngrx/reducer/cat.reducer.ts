import {CatState} from '../state/cat.state';
import {CatModel} from '../../models/cat.model';
import {createReducer, on} from '@ngrx/store';
import * as CatActions from '../actions/cat.actions';

export const initialCatState: CatState = {
  cats: [] ,
  catsDetail: <CatModel>{},
  isloading: false,
  error: null
}

export const catReducer = createReducer(
  initialCatState,

  on(CatActions.getAllCats, (state, {type}) =>{
    console.log(type);
  return {
    ...state,
    isloading: true,
  };
  }
  ),

  on( CatActions.getAllCatsSuccess, (state, {type, cats}) => {
      console.log(type);
      return {
        ...state,
        cats: cats,
        isloading: false,
        error: null
      }
    }
  ),
  on(CatActions.getAllCatsFailure, (state, {type, error}) => {
      console.log(type);
      return {
        ...state,
        isloading: false,
        error: error
      }
    }
  ),

  on(CatActions.getCatDetail, (state, {type}) => {
    console.log(type);
    return {
      ...state,
      isloading: true,
    };
  }
  ),

  on(CatActions.getCatDetailSuccess, (state, {type, cat}) => {
    console.log(type);
    return {
      ...state,
      catsDetail: cat,
      isloading: false,
      error: null
    }
  }),
)
