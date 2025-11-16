import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Variable } from './components/variable/variable';
import { DataBinding } from './components/variable/data-binding/data-binding';
import { Signal } from './components/signal/signal';
import { NgIf } from "./components/ng-if/ng-if";
import { Ngfor } from "./components/ngfor/ngfor";
import { Ngclass } from "./components/ngclass/ngclass";

@Component({
  selector: 'app-root',
  imports: [Signal, NgIf, Ngfor, Ngclass, RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'angular_tutorial';
}
