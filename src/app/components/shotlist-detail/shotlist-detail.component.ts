import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ShotlistService } from '../../services/shotlist.service.js';
import { Shot, Shotlist } from '../../models/shot.model.js';

@Component({
  selector: 'app-shotlist-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    @if (shotlist(); as sl) {
      <div class="space-y-6">
        <div class="flex justify-between items-center">
          <div>
            <h2 class="text-3xl font-bold text-gray-900">{{ sl.name }}</h2>
            <p class="text-gray-600 mt-1">{{ sl.description || 'No description' }}</p>
          </div>
          <div class="flex space-x-3">
            <button 
              (click)="exportJSON()"
              class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium">
              Export JSON
            </button>
            <button 
              (click)="exportCSV()"
              class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium">
              Export CSV
            </button>
            <a 
              routerLink="/shotlists"
              class="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md font-medium">
              Back to List
            </a>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h3 class="text-lg font-medium text-gray-900">Shots ({{ sl.shots.length }})</h3>
            <button 
              (click)="addShot()"
              class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm font-medium">
              Add Shot
            </button>
          </div>
          
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Scene</th>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Shot #</th>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Movement</th>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Equipment</th>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th class="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                @for (shot of sl.shots; track shot.id) {
                  <tr class="hover:bg-gray-50">
                    <td class="px-3 py-2">
                      <input 
                        [(ngModel)]="shot.scene"
                        (blur)="updateShot(shot)"
                        class="w-full border-0 bg-transparent focus:ring-2 focus:ring-blue-500 rounded px-2 py-1">
                    </td>
                    <td class="px-3 py-2">
                      <input 
                        [(ngModel)]="shot.shotNumber"
                        (blur)="updateShot(shot)"
                        class="w-full border-0 bg-transparent focus:ring-2 focus:ring-blue-500 rounded px-2 py-1">
                    </td>
                    <td class="px-3 py-2">
                      <input 
                        [(ngModel)]="shot.description"
                        (blur)="updateShot(shot)"
                        class="w-full border-0 bg-transparent focus:ring-2 focus:ring-blue-500 rounded px-2 py-1">
                    </td>
                    <td class="px-3 py-2">
                      <input 
                        [(ngModel)]="shot.shotSize"
                        (blur)="updateShot(shot)"
                        class="w-full border-0 bg-transparent focus:ring-2 focus:ring-blue-500 rounded px-2 py-1">
                    </td>
                    <td class="px-3 py-2">
                      <input 
                        [(ngModel)]="shot.movement"
                        (blur)="updateShot(shot)"
                        class="w-full border-0 bg-transparent focus:ring-2 focus:ring-blue-500 rounded px-2 py-1">
                    </td>
                    <td class="px-3 py-2">
                      <input 
                        [(ngModel)]="shot.equipment"
                        (blur)="updateShot(shot)"
                        class="w-full border-0 bg-transparent focus:ring-2 focus:ring-blue-500 rounded px-2 py-1">
                    </td>
                    <td class="px-3 py-2">
                      <input 
                        [(ngModel)]="shot.location"
                        (blur)="updateShot(shot)"
                        class="w-full border-0 bg-transparent focus:ring-2 focus:ring-blue-500 rounded px-2 py-1">
                    </td>
                    <td class="px-3 py-2">
                      <input 
                        type="number"
                        [(ngModel)]="shot.duration"
                        (blur)="updateShot(shot)"
                        class="w-20 border-0 bg-transparent focus:ring-2 focus:ring-blue-500 rounded px-2 py-1">
                    </td>
                    <td class="px-3 py-2">
                      <select 
                        [(ngModel)]="shot.status"
                        (change)="updateShot(shot)"
                        class="border-0 bg-transparent focus:ring-2 focus:ring-blue-500 rounded px-2 py-1">
                        <option value="Planned">Planned</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Done</option>
                      </select>
                    </td>
                    <td class="px-3 py-2">
                      <button 
                        (click)="deleteShot(shot.id)"
                        class="text-red-600 hover:text-red-800">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                      </button>
                    </td>
                  </tr>
                } @empty {
                  <tr>
                    <td colspan="10" class="px-6 py-8 text-center text-gray-500">
                      No shots yet. Click "Add Shot" to get started.
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    } @else {
      <div class="text-center py-12">
        <h2 class="text-2xl font-bold text-gray-900">Shotlist not found</h2>
        <p class="mt-2 text-gray-600">The shotlist you're looking for doesn't exist.</p>
        <a routerLink="/shotlists" class="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium">
          Back to Shotlists
        </a>
      </div>
    }
  `
})
export class ShotlistDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private shotlistService = inject(ShotlistService);
  
  private shotlistId = signal<string>('');
  shotlist = computed(() => {
    const id = this.shotlistId();
    return id ? this.shotlistService.getShotlist(id) : null;
  });

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.shotlistId.set(params['id']);
    });
  }

  addShot() {
    const shotlistId = this.shotlistId();
    if (shotlistId) {
      this.shotlistService.addShot(shotlistId);
    }
  }

  updateShot(shot: Shot) {
    const shotlistId = this.shotlistId();
    if (shotlistId) {
      this.shotlistService.updateShot(shotlistId, shot.id, shot);
    }
  }

  deleteShot(shotId: string) {
    const shotlistId = this.shotlistId();
    if (shotlistId && confirm('Are you sure you want to delete this shot?')) {
      this.shotlistService.deleteShot(shotlistId, shotId);
    }
  }

  exportJSON() {
    const sl = this.shotlist();
    if (sl) {
      this.shotlistService.exportShotlistJSON(sl.id);
    }
  }

  exportCSV() {
    const sl = this.shotlist();
    if (sl) {
      this.shotlistService.exportShotlistCSV(sl.id);
    }
  }
}
