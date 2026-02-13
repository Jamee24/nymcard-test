import { Component, Input } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  @Input() peopleList: any = [
    { name: '', date: '' },
    { name: '', date: '' }
  ];
  sortedPeopleList: any[] = [];
  sortOption: string;

  constructor() {
    this.sortOption = 'name'; // default sort option
  }

  ngOnChanges() {
    this.sortPeople();
  }

  sortBy(option: string) {
    this.sortOption = option;
    this.sortPeople();
  }

  sortPeople() {
    if (this.sortOption === 'name') {
      this.sortedPeopleList = this.peopleList.slice().sort((a: any, b: any) => a.name.localeCompare(b.name));
    } else if (this.sortOption === 'age') {
      this.sortedPeopleList = this.peopleList.slice().sort((a: any, b: any) => new Date(b.birthDate).getTime() - new Date(a.birthDate).getTime());
    }
  }
}