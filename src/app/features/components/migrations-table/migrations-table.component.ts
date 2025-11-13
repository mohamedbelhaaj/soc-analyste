import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Mitigation } from '@core/models/migrations.model';
import { MigrationsService } from '@core/services/migrations.service';
@Component({
  selector: 'app-migrations-table',
standalone: true,
  imports: [CommonModule, RouterModule],  templateUrl: './migrations-table.component.html',
  styleUrl: './migrations-table.component.scss'
})
export class MigrationsTableComponent implements OnInit {
  mitigations: Mitigation[] = [];
  username = localStorage.getItem('username') ?? 'User';
  role = localStorage.getItem('role') ?? 'analyst';

  constructor(private migrationsService: MigrationsService) {}

  ngOnInit(): void {
    this.loadMitigations();
  }

  loadMitigations(): void {
    this.migrationsService.list().subscribe({
      next: res => this.mitigations = res.results,
      error: err => console.error(err)
    });
  }

  badgeStatus(s: string): string {
    return `badge-${s}`;
  }

  execute(m: Mitigation): void {
    if (confirm(`Exécuter l'action « ${m.action_type} » sur ${m.target_value} ?`)) {
      this.migrationsService.execute(m.id).subscribe({
        next: res => {
          alert(res.message);
          this.loadMitigations(); // refresh
        },
        error: err => alert(err.error?.error || 'Erreur')
      });
    }
  }
}

