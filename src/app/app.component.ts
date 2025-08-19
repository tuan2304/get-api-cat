import { Component } from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import {Auth} from '@angular/fire/auth';
import {Store} from '@ngrx/store';
import {AuthState} from './ngrx/state/auth.state';
import * as AuthActions from './ngrx/actions/auth.actions';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'get-api-cat';

  constructor(private auth: Auth, private router: Router, private store: Store<{
    auth: AuthState
  }>) {
    this.auth.onAuthStateChanged(async (user) => {
      if (user) {
        this.router.navigate(['/home']);
        const idToken = await this.auth.currentUser?.getIdToken();
        this.store.dispatch(AuthActions.storeCurrentUser({
          user: {

            displayName: user.displayName,
            email: user.email,
            photoURL: user.photoURL,
            uid: user.uid
          },
          idToken: idToken || ''
        }))
      } else {
        console.log('No user is logged in');
        this.router.navigate(['/login']);
      }
    });
  }
}
