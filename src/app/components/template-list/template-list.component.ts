import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShotlistService } from '../../services/shotlist.service.js';

@Component({
  selector: 'app-template-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <h2 class="text-3xl font-bold text-gray-900">Templates</h2>
      </div>

      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div class="text-center py-12">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          <h3 class="mt-2 text-lg font-medium text-gray-900">Templates Coming Soon</h3>
          <p class="mt-1 text-sm text-gray-500">
            Template management for saving and reusing shotlist structures will be implemented next.
          </p>
        </div>
      </div>
    </div>
  `
})
export class TemplateListComponent {
  private shotlistService = inject(ShotlistService);
}
