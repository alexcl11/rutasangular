import { routing, appRoutingProvider } from './app.routing';

import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { MusicaComponent } from './components/musica.component/musica.component';
import { HomeComponent } from './components/home.component/home.component';
import { CineComponent } from './components/cine.component/cine.component';
import { MenuComponent } from './components/menu.component/menu.component';
import { NotfoundComponent } from './components/notfound.component/notfound.component';
import { NumeroDobleComponent } from './components/numero.doble.component/numero.doble.component';
import { TablamultiplicarroutingComponent } from './components/tablamultiplicarrouting.component/tablamultiplicarrouting.component';
import { MenutablamultiplicarComponent } from './components/menutablamultiplicar.component/menutablamultiplicar.component';

@NgModule({
  declarations: [
    App,
    MusicaComponent,
    HomeComponent,
    CineComponent,
    MenuComponent,
    NotfoundComponent,
    NumeroDobleComponent,
    TablamultiplicarroutingComponent,
    MenutablamultiplicarComponent
  ],
  imports: [
    BrowserModule, routing
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    appRoutingProvider
  ],
  bootstrap: [App]
})
export class AppModule { }
