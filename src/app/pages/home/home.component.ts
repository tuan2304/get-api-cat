import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {CatState} from '../../ngrx/state/cat.state';
import {Router, RouterLink} from '@angular/router';
import {Observable, Subscription} from 'rxjs';
import {CatModel} from '../../models/cat.model';
import * as CatActions from '../../ngrx/actions/cat.actions';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [
    MatProgressSpinnerModule,
    AsyncPipe,
    RouterLink,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit ,OnDestroy {
  subscriptions$: Subscription [] = [];
  cat$!: Observable<CatModel[]>;
  isLoading$: Observable<boolean>;

  constructor(
    private router: Router,
    private store: Store<{
      cats: CatState
    }>
  ) {
    this.isLoading$ = this.store.select('cats', 'isloading');
    this.cat$ = this.store.select('cats', 'cats');
    this.getCats();
  }
  getCats() {
    this.store.dispatch(CatActions.getAllCats());
  }
ngOnInit() {
  this.subscriptions$.push(
    this.cat$.subscribe((cats: CatModel[]) => {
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
