import { enableProdMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { environment } from './environments/environment';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';

if (environment.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([
      {
        path: 'voting',
        loadChildren: () => import('./app/voting/voting.module').then(m => m.VotingModule)
      }
    ]),
    provideAnimations(),
    provideHttpClient()
  ]
}).catch(error => console.error(error));

