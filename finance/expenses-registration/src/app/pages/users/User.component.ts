import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'ameda-monorepo-projects-user',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './User.component.html',
  styleUrl: './User.component.scss',
})
export class UserComponent implements OnInit{
  protected readonly route = inject(ActivatedRoute);

  ngOnInit(): void {
    //we can access the resolved data inside your components using the data
    // property of the route snapshot
    this.route.snapshot.data;
  }
}
