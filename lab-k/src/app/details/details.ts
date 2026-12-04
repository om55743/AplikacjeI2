import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  id?: number;
  person?: Person;

  constructor(
    private route: ActivatedRoute,
    private personLs: PersonLs,
  ) {}

  ngOnInit(): void {
    // Read the :id parameter from the URL and load that person from LocalStorage
    this.route.paramMap.subscribe((params) => {
      this.id = Number(params.get('id'));
      this.person = this.personLs.getPerson(this.id);
    });
  }
}
