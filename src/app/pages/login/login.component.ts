import {Component, OnDestroy, OnInit} from '@angular/core';
import * as AuthAction from '../../ngrx/actions/auth.actions';
import {Observable, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {AuthState} from '../../ngrx/state/auth.state';
import { Router } from '@angular/router';
import {AsyncPipe} from '@angular/common';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';


@Component({
  selector: 'app-login',
  imports: [
    AsyncPipe,
    MatProgressSpinnerModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit , OnDestroy {
  currentUser$!: Observable<any>;
  idToken$!: Observable<string>;
  isLoading$!: Observable<boolean>;
  subscriptions$: Subscription[] = [];

  constructor(
    private router: Router,
    private store: Store<{
      auth: AuthState;
    }>
  ) {
    this.currentUser$ = this.store.select('auth', 'currentUser');
    this.idToken$ = this.store.select('auth', 'idToken');
    this.isLoading$ = this.store.select('auth', 'isLoading');
  }

  ngOnInit() {
    this.subscriptions$.push(
      this.currentUser$.subscribe((user) => {
        if (user) {
          console.log('Current User:', user);
          this.router.navigate(['/home']);
        }
      }),
      this.idToken$.subscribe((idToken: string) => {
        console.log(idToken);
      })
    )
  }

  ngOnDestroy() {
    this.subscriptions$.forEach(sub => sub.unsubscribe());
  }

  loginWithGoogle() {

    this.store.dispatch(AuthAction.login());
  }

  logout() {
    this.store.dispatch(AuthAction.logout());

  }
}
