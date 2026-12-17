import { bootstrapApplication } from '@angular/platform-browser';
import { initializeApp } from 'firebase/app';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { startAppCheck } from './app/shared/app-check';
import { firebaseConfig } from './environments/firebase.config';

startAppCheck(initializeApp(firebaseConfig));
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
