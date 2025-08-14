import {Component, OnDestroy, OnInit} from '@angular/core';
import {Observable, Subscription} from 'rxjs';
import {CatModel} from '../../models/cat.model';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {Store} from '@ngrx/store';
import {CatState} from '../../ngrx/state/cat.state';
import * as CatActions from '../../ngrx/actions/cat.actions';
import {AsyncPipe} from '@angular/common';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

@Component({
  selector: 'app-detail',
  imports: [
    AsyncPipe,
    MatProgressSpinnerModule,
    RouterLink
  ],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss'
})
export class DetailComponent implements OnInit ,OnDestroy {
  subscriptions$: Subscription [] = [];
  cat$!: Observable<CatModel>;
  isLoading$: Observable<boolean>;

  constructor(
    private activatedRouter: ActivatedRoute,
    private store: Store<{
      cats: CatState
    }>
  ) {
    this.isLoading$ = this.store.select('cats', 'isloading');
    this.cat$ = this.store.select('cats', 'catsDetail');
    this.getDetailCat();
  }
  getDetailCat() {
    let {id} = this.activatedRouter.snapshot.params;
    this.store.dispatch(CatActions.getCatDetail({id}));
  }
  ngOnInit() {
    this.subscriptions$.push(
      this.cat$.subscribe((cats: CatModel) => {
        console.log(cats);
      })
    );
  }
  ngOnDestroy() {
    this.subscriptions$.forEach((subscription: Subscription) => {
      subscription.unsubscribe();
    });
  }
}
