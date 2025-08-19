import {Component, OnDestroy, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';

import {Observable, Subscription} from 'rxjs';


import {AsyncPipe} from '@angular/common';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {
  MatCard, MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {ProductState} from '../../ngrx/state/product.state';
import {ProductModel} from '../../models/product.model';
import * as ProductActions from '../../ngrx/actions/product.actions';
import {AuthState} from '../../ngrx/state/auth.state';
@Component({
  selector: 'app-detail',
  imports: [
    AsyncPipe,
    MatProgressSpinnerModule,
    MatCardContent,
    MatCardImage,
    MatCardSubtitle,
    MatCardTitle,
    MatCard,
    MatCardHeader,
    MatCardActions,
    MatButton,
  ],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss'
})
export class DetailComponent implements OnInit, OnDestroy {



  subscriptions: Subscription[] = [];
  productDetail$ !: Observable<ProductModel>;
  idToken$ !: Observable<string>;
  idToken!: string;
  productId: string = '';

  constructor(
    private activatedRoute : ActivatedRoute,
    private store: Store<{
      product: ProductState
      auth: AuthState
    }>

  ) {
    let {id} = this.activatedRoute.snapshot.params;
    this.productId = id;
    this.productDetail$ = this.store.select('product', 'productDetail');
    this.idToken$ = this.store.select('auth', 'idToken');

    // this.store.dispatch(CharacterActions.getCharacterById({id: id}))
  }

  ngOnInit() {
    this.subscriptions.push(

      this.productDetail$.subscribe((product:ProductModel) =>{
        if(product.id){
          console.log(product);
        }
      }),
      this.idToken$.subscribe((idToken:string) =>{
        if (idToken){
          this.idToken = idToken;
          this.store.dispatch(ProductActions.getProductDetail({productId:this.productId,idToken:this.idToken }))
        }

      })
    )
  }

  ngOnDestroy() {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());
  }


}
