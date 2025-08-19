import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import {provideHttpClient} from '@angular/common/http';
import {productReducer} from './ngrx/reducer/product.reducer';
import {authReducer} from './ngrx/reducer/auth.reducer';
import * as productEffects from './ngrx/effects/product.effects';
import * as AuthEffects from './ngrx/effects/auth.effects';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';


export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideStore(
      {
        product: productReducer,
        auth: authReducer
      }
    ),
    provideEffects(
      productEffects,
      AuthEffects
    ),
    provideHttpClient(),
    provideFirebaseApp(() => initializeApp({
      projectId: "buoi11-381d4",
      appId: "1:830750548564:web:431586440bc8cf206f83c1",
      storageBucket: "buoi11-381d4.firebasestorage.app",
      apiKey: "AIzaSyCunRm1Iz3RUi4e4VSiBZ28dBmb8bfMP0E",
      authDomain: "buoi11-381d4.firebaseapp.com",
      messagingSenderId: "830750548564"
    })), provideAuth(() => getAuth())
  ]
};
