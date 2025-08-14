import * as  CatActions from '../actions/cat.actions';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {inject} from '@angular/core';
import {CatService} from '../../service/cat/cat.service';
import {catchError, map, of, switchMap} from 'rxjs';


export const catEffects = createEffect(
  (action$ = inject(Actions), catService = inject(CatService)) =>
  {
    return action$.pipe(
      ofType(CatActions.getAllCats),
      switchMap(() =>
        catService.getCat().pipe(
          map((cats) => CatActions.getAllCatsSuccess({cats: cats})),
          catchError((error: {error: any}) =>
            of(CatActions.getAllCatsFailure({error: error})))
        )
      )
    )
  },
  {functional: true}
  )

export const catDetailEffects = createEffect(
  (action$ = inject(Actions), catService = inject(CatService)) =>
  {
    return action$.pipe(
      ofType(CatActions.getCatDetail),
      switchMap((action) =>
        catService.getCatById(action.id).pipe(
          map((cat) => CatActions.getCatDetailSuccess({cat: cat})),
          catchError((error: {error: any}) =>
            of(CatActions.getCatDetailFailure({error: error})))
        )
      )
    )
  },
  {functional: true}
);
