import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { User } from '../../model/user.model';

@Component({
  selector: 'ameda-monorepo-projects-user',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './User.component.html',
  styleUrl: './User.component.scss',
})
export class UserComponent {
  @Input() users: User[] = [];
}
