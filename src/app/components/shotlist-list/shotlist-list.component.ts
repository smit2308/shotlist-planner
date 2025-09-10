import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ShotlistService } from '../../services/shotlist.service.js';
import { Shotlist } from '../../models/shot.model.js';

@Component({
  selector: 'app-shotlist-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <h2 class="text-3xl font-bold text-gray-900">Shotlists</h2>
        <button 
          (click)="showCreateForm.set(true)"
          class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium">
          Create New Shotlist
        </button>
      </div>

      @if (showCreateForm()) {
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Create New Shotlist</h3>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input 
                [ngModel]="newShotlistName()"
                (ngModelChange)="newShotlistName.set($event)"
                (keyup.enter)="createShotlist()"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter shotlist name"
                #nameInput>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Description (optional)</label>
              <textarea 
                [ngModel]="newShotlistDescription()"
                (ngModelChange)="newShotlistDescription.set($event)"
                class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                rows="3"
                placeholder="Enter description"></textarea>
            </div>
            <div class="flex space-x-3">
              <button 
                (click)="createShotlist()"
                [disabled]="!newShotlistName().trim()"
                class="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md font-medium">
                Create
              </button>
              <button 
                (click)="cancelCreate()"
                class="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md font-medium">
                Cancel
              </button>
            </div>
          </div>
        </div>
      }

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        @for (shotlist of shotlists(); track shotlist.id) {
          <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div class="flex justify-between items-start mb-4">
              <h3 class="text-lg font-semibold text-gray-900">{{ shotlist.name }}</h3>
              <div class="flex space-x-2">
                <button 
                  (click)="duplicateShotlist(shotlist)"
                  class="text-gray-400 hover:text-gray-600"
                  title="Duplicate">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                  </svg>
                </button>
                <button 
                  (click)="deleteShotlist(shotlist.id)"
                  class="text-red-400 hover:text-red-600"
                  title="Delete">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                  </svg>
                </button>
              </div>
            </div>
            
            <p class="text-gray-600 text-sm mb-4">{{ shotlist.description || 'No description' }}</p>
            
            <div class="flex justify-between items-center text-sm text-gray-500 mb-4">
              <span>{{ shotlist.shots.length }} shots</span>
              <span>{{ formatDate(shotlist.updatedAt) }}</span>
            </div>
            
            <a 
              [routerLink]="['/shotlists', shotlist.id]"
              class="block w-full text-center bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 px-4 rounded-md font-medium transition-colors">
              Open Shotlist
            </a>
          </div>
        } @empty {
          <div class="col-span-full text-center py-12">
            <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            <h3 class="mt-2 text-sm font-medium text-gray-900">No shotlists</h3>
            <p class="mt-1 text-sm text-gray-500">Get started by creating your first shotlist.</p>
            <div class="mt-6">
              <button 
                (click)="showCreateForm.set(true)"
                class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium">
                Create New Shotlist
              </button>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class ShotlistListComponent {
  private shotlistService = inject(ShotlistService);
  
  shotlists = this.shotlistService.shotlists;
  showCreateForm = signal(false);
  newShotlistName = signal('');
  newShotlistDescription = signal('');

  createShotlist() {
    const name = this.newShotlistName().trim();
    if (name) {
      this.shotlistService.createShotlist(name, this.newShotlistDescription().trim());
      this.cancelCreate();
    }
  }

  cancelCreate() {
    this.showCreateForm.set(false);
    this.newShotlistName.set('');
    this.newShotlistDescription.set('');
  }

  duplicateShotlist(shotlist: Shotlist) {
    const name = prompt('Enter name for duplicated shotlist:', `${shotlist.name} (Copy)`);
    if (name?.trim()) {
      this.shotlistService.duplicateShotlist(shotlist.id, name.trim());
    }
  }

  deleteShotlist(id: string) {
    if (confirm('Are you sure you want to delete this shotlist?')) {
      this.shotlistService.deleteShotlist(id);
    }
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(date));
  }
}
