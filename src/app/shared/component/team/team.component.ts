import { Component } from '@angular/core';
import{ TeamMember } from '../../interface/team';


@Component({
  selector: 'app-team',
  standalone: true,
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent {
  team: TeamMember[] = [
    { name: 'John Deo', role: 'Master Chef', img: 'img/team-1.jpg', delay: '0.1s' },
    { name: 'Jane Doe', role: 'Assistant', img: 'img/team-2.jpg', delay: '0.3s' },
    { name: 'Peter Smith', role: 'Assistant', img: 'img/team-3.jpg', delay: '0.5s' },
  ];
}
