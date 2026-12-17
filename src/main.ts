import { bootstrapApplication } from '@angular/platform-browser';
import { initializeApp } from 'firebase/app';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { firebaseConfig } from './environments/firebase.config';

initializeApp(firebaseConfig);
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
