import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {

  private loadingSubject =
    new BehaviorSubject<boolean>(false);

    // Initially spinner is false - means hidden
    // Its private cz components must not control the state - encapsulation

  loading$ =
    this.loadingSubject.asObservable();

  show() {
    this.loadingSubject.next(true);
  }

  hide() {
    this.loadingSubject.next(false);
  }
}