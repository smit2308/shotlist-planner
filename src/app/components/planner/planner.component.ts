import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShotlistService } from '../../services/shotlist.service.js';

@Component({
  selector: 'app-planner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <h2 class="text-3xl font-bold text-gray-900">Planner</h2>
      </div>

      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div class="text-center py-12">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 4v10m6-10v10m-6 4h6"></path>
          </svg>
          <h3 class="mt-2 text-lg font-medium text-gray-900">Planner Coming Soon</h3>
          <p class="mt-1 text-sm text-gray-500">
            The planner view with day scheduling and drag-drop functionality will be implemented next.
          </p>
        </div>
      </div>
    </div>
  `
})
export class PlannerComponent {
  private shotlistService = inject(ShotlistService);
}
