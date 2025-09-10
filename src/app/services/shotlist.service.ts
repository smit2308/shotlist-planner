import { Injectable, signal, computed } from '@angular/core';
import { StorageService } from './storage.service';
import { Shot, Shotlist, ShotlistTemplate, UndoRedoAction } from '../models/shot.model';

@Injectable({
  providedIn: 'root'
})
export class ShotlistService {
  shotlists = signal<Shotlist[]>([]);
  private templates = signal<ShotlistTemplate[]>([]);
  private undoStack = signal<UndoRedoAction[]>([]);
  private redoStack = signal<UndoRedoAction[]>([]);
  private readonly maxUndoActions = 20;

  readonly shotlists$ = this.shotlists.asReadonly();
  readonly templates$ = this.templates.asReadonly();
  readonly canUndo = computed(() => this.undoStack().length > 0);
  readonly canRedo = computed(() => this.redoStack().length > 0);

  constructor(private storageService: StorageService) {
    this.loadData();
  }

  private loadData(): void {
    const shotlists = this.storageService.get<Shotlist[]>('shotlists') || [];
    const templates = this.storageService.get<ShotlistTemplate[]>('templates') || [];
    
    this.shotlists.set(shotlists.map(sl => ({
      ...sl,
      createdAt: new Date(sl.createdAt),
      updatedAt: new Date(sl.updatedAt),
      shots: sl.shots.map(shot => ({
        ...shot,
        shootDate: shot.shootDate ? new Date(shot.shootDate) : undefined
      }))
    })));
    
    this.templates.set(templates.map(t => ({
      ...t,
      createdAt: new Date(t.createdAt)
    })));
  }

  private saveData(): void {
    this.storageService.set('shotlists', this.shotlists());
    this.storageService.set('templates', this.templates());
  }

  private saveToStorage(): void {
    this.saveData();
  }

  private addToHistory(type: UndoRedoAction['type'], entityType: UndoRedoAction['entityType'], entityId: string, previousState?: any, newState?: any): void {
    this.addUndoAction({
      type,
      entityType,
      entityId,
      previousState,
      newState,
      timestamp: new Date()
    });
  }

  private addUndoAction(action: UndoRedoAction): void {
    const stack = this.undoStack();
    stack.push(action);
    
    if (stack.length > this.maxUndoActions) {
      stack.shift();
    }
    
    this.undoStack.set([...stack]);
    this.redoStack.set([]);
  }

  createShotlist(name: string, description: string = ''): Shotlist {
    const shotlist: Shotlist = {
      id: this.generateId(),
      name,
      description,
      shots: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const shotlists = [...this.shotlists(), shotlist];
    this.shotlists.set(shotlists);
    this.saveData();

    this.addUndoAction({
      type: 'create',
      entityType: 'shotlist',
      entityId: shotlist.id,
      newState: shotlist,
      timestamp: new Date()
    });

    return shotlist;
  }

  updateShotlist(id: string, updates: Partial<Shotlist>): void {
    const shotlists = this.shotlists();
    const index = shotlists.findIndex(sl => sl.id === id);
    
    if (index !== -1) {
      const previousState = { ...shotlists[index] };
      const updatedShotlist = {
        ...shotlists[index],
        ...updates,
        updatedAt: new Date()
      };
      
      shotlists[index] = updatedShotlist;
      this.shotlists.set([...shotlists]);
      this.saveData();

      this.addUndoAction({
        type: 'update',
        entityType: 'shotlist',
        entityId: id,
        previousState,
        newState: updatedShotlist,
        timestamp: new Date()
      });
    }
  }

  deleteShotlist(id: string): void {
    const shotlists = this.shotlists();
    const shotlist = shotlists.find(sl => sl.id === id);
    
    if (shotlist) {
      const filtered = shotlists.filter(sl => sl.id !== id);
      this.shotlists.set(filtered);
      this.saveData();

      this.addUndoAction({
        type: 'delete',
        entityType: 'shotlist',
        entityId: id,
        previousState: shotlist,
        timestamp: new Date()
      });
    }
  }

  addShot(shotlistId: string, shot?: Partial<Shot>): Shot {
    const shotlists = this.shotlists();
    const shotlist = shotlists.find(sl => sl.id === shotlistId);
    
    if (!shotlist) {
      throw new Error('Shotlist not found');
    }

    const newShot: Shot = {
      id: this.generateId(),
      scene: shot?.scene || '',
      shotNumber: shot?.shotNumber || '',
      description: shot?.description || '',
      shotSize: shot?.shotSize || '',
      movement: shot?.movement || '',
      equipment: shot?.equipment || '',
      location: shot?.location || '',
      talent: shot?.talent || '',
      duration: shot?.duration || 0,
      priority: shot?.priority || 'Medium',
      notes: shot?.notes || '',
      status: shot?.status || 'Planned',
      order: shotlist.shots.length,
      ...shot
    };

    shotlist.shots.push(newShot);
    shotlist.updatedAt = new Date();
    
    this.shotlists.set([...shotlists]);
    this.saveData();

    this.addUndoAction({
      type: 'create',
      entityType: 'shot',
      entityId: newShot.id,
      newState: newShot,
      timestamp: new Date()
    });

    return newShot;
  }

  updateShot(shotlistId: string, shotId: string, updates: Partial<Shot>): void {
    const shotlists = this.shotlists();
    const shotlist = shotlists.find(sl => sl.id === shotlistId);
    
    if (!shotlist) return;

    const shotIndex = shotlist.shots.findIndex(s => s.id === shotId);
    if (shotIndex === -1) return;

    const previousState = { ...shotlist.shots[shotIndex] };
    const updatedShot = { ...shotlist.shots[shotIndex], ...updates };
    
    shotlist.shots[shotIndex] = updatedShot;
    shotlist.updatedAt = new Date();
    
    this.shotlists.set([...shotlists]);
    this.saveData();

    this.addUndoAction({
      type: 'update',
      entityType: 'shot',
      entityId: shotId,
      previousState,
      newState: updatedShot,
      timestamp: new Date()
    });
  }

  deleteShot(shotlistId: string, shotId: string): void {
    const shotlists = this.shotlists();
    const shotlist = shotlists.find(sl => sl.id === shotlistId);
    
    if (!shotlist) return;

    const shot = shotlist.shots.find(s => s.id === shotId);
    if (!shot) return;

    shotlist.shots = shotlist.shots.filter(s => s.id !== shotId);
    shotlist.updatedAt = new Date();
    
    this.shotlists.set([...shotlists]);
    this.saveData();

    this.addUndoAction({
      type: 'delete',
      entityType: 'shot',
      entityId: shotId,
      previousState: shot,
      timestamp: new Date()
    });
  }

  reorderShots(shotlistId: string, shotIds: string[]): void {
    const shotlists = this.shotlists();
    const shotlist = shotlists.find(sl => sl.id === shotlistId);
    
    if (!shotlist) return;

    const previousOrder = shotlist.shots.map(s => s.id);
    const reorderedShots = shotIds.map((id, index) => {
      const shot = shotlist.shots.find(s => s.id === id);
      return shot ? { ...shot, order: index } : null;
    }).filter(Boolean) as Shot[];

    shotlist.shots = reorderedShots;
    shotlist.updatedAt = new Date();
    
    this.shotlists.set([...shotlists]);
    this.saveData();

    this.addUndoAction({
      type: 'reorder',
      entityType: 'shot',
      entityId: shotlistId,
      previousState: previousOrder,
      newState: shotIds,
      timestamp: new Date()
    });
  }

  saveAsTemplate(shotlistId: string, templateName: string, templateDescription: string = ''): ShotlistTemplate {
    const shotlist = this.shotlists().find(sl => sl.id === shotlistId);
    if (!shotlist) {
      throw new Error('Shotlist not found');
    }

    const template: ShotlistTemplate = {
      id: this.generateId(),
      name: templateName,
      description: templateDescription,
      shots: shotlist.shots.map(({ id, shootDate, ...shot }) => shot),
      createdAt: new Date()
    };

    const templates = [...this.templates(), template];
    this.templates.set(templates);
    this.saveData();

    return template;
  }

  createFromTemplate(templateId: string, shotlistName: string): Shotlist {
    const template = this.templates().find(t => t.id === templateId);
    if (!template) {
      throw new Error('Template not found');
    }

    const shotlist: Shotlist = {
      id: this.generateId(),
      name: shotlistName,
      description: `Created from template: ${template.name}`,
      shots: template.shots.map((shot, index) => ({
        ...shot,
        id: this.generateId(),
        order: index
      })),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const shotlists = [...this.shotlists(), shotlist];
    this.shotlists.set(shotlists);
    this.saveData();

    return shotlist;
  }

  deleteTemplate(id: string): void {
    const templates = this.templates().filter(t => t.id !== id);
    this.templates.set(templates);
    this.saveData();
  }

  exportShotlistAsJSON(id: string): string {
    const shotlist = this.shotlists().find(sl => sl.id === id);
    if (!shotlist) {
      throw new Error('Shotlist not found');
    }
    return JSON.stringify(shotlist, null, 2);
  }

  exportShotlistAsCSV(id: string): string {
    const shotlist = this.shotlists().find(sl => sl.id === id);
    if (!shotlist) {
      throw new Error('Shotlist not found');
    }

    const headers = [
      'ID', 'Scene', 'Shot Number', 'Description', 'Shot Size', 'Movement',
      'Equipment', 'Location', 'Talent', 'Duration', 'Priority', 'Notes', 'Status'
    ];

    const rows = shotlist.shots.map(shot => [
      shot.id,
      shot.scene,
      shot.shotNumber,
      shot.description,
      shot.shotSize,
      shot.movement,
      shot.equipment,
      shot.location,
      shot.talent,
      shot.duration.toString(),
      shot.priority,
      shot.notes,
      shot.status
    ]);

    return [headers, ...rows].map(row => 
      row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(',')
    ).join('\n');
  }

  importShotlistFromJSON(jsonData: string): Shotlist {
    try {
      const data = JSON.parse(jsonData);
      const shotlist: Shotlist = {
        ...data,
        id: this.generateId(),
        createdAt: new Date(),
        updatedAt: new Date(),
        shots: data.shots.map((shot: any, index: number) => ({
          ...shot,
          id: this.generateId(),
          order: index,
          shootDate: shot.shootDate ? new Date(shot.shootDate) : undefined
        }))
      };

      const shotlists = [...this.shotlists(), shotlist];
      this.shotlists.set(shotlists);
      this.saveData();

      return shotlist;
    } catch (error) {
      throw new Error('Invalid JSON format');
    }
  }

  undo(): void {
    const undoStack = this.undoStack();
    const action = undoStack.pop();
    
    if (!action) return;

    this.redoStack.set([...this.redoStack(), action]);
    this.undoStack.set([...undoStack]);

    this.applyUndoAction(action, true);
  }

  redo(): void {
    const redoStack = this.redoStack();
    const action = redoStack.pop();
    
    if (!action) return;

    this.undoStack.set([...this.undoStack(), action]);
    this.redoStack.set([...redoStack]);

    this.applyUndoAction(action, false);
  }

  private applyUndoAction(action: UndoRedoAction, isUndo: boolean): void {
    const shotlists = this.shotlists();
    
    switch (action.type) {
      case 'create':
        if (isUndo) {
          if (action.entityType === 'shotlist') {
            this.shotlists.set(shotlists.filter(sl => sl.id !== action.entityId));
          } else {
            const shotlist = shotlists.find(sl => sl.shots.some(s => s.id === action.entityId));
            if (shotlist) {
              shotlist.shots = shotlist.shots.filter(s => s.id !== action.entityId);
              this.shotlists.set([...shotlists]);
            }
          }
        } else {
          if (action.entityType === 'shotlist') {
            this.shotlists.set([...shotlists, action.newState]);
          }
        }
        break;
        
      case 'delete':
        if (isUndo) {
          if (action.entityType === 'shotlist') {
            this.shotlists.set([...shotlists, action.previousState]);
          } else {
            const shotlist = shotlists.find(sl => sl.id === action.entityId);
            if (shotlist) {
              shotlist.shots.push(action.previousState);
              this.shotlists.set([...shotlists]);
            }
          }
        }
        break;
        
      case 'update':
        const targetState = isUndo ? action.previousState : action.newState;
        if (action.entityType === 'shotlist') {
          const index = shotlists.findIndex(sl => sl.id === action.entityId);
          if (index !== -1) {
            shotlists[index] = targetState;
            this.shotlists.set([...shotlists]);
          }
        } else {
          const shotlist = shotlists.find(sl => sl.shots.some(s => s.id === action.entityId));
          if (shotlist) {
            const shotIndex = shotlist.shots.findIndex(s => s.id === action.entityId);
            if (shotIndex !== -1) {
              shotlist.shots[shotIndex] = targetState;
              this.shotlists.set([...shotlists]);
            }
          }
        }
        break;
    }
    
    this.saveData();
  }

  getShotlist(id: string): Shotlist | null {
    return this.shotlists().find(sl => sl.id === id) || null;
  }

  duplicateShotlist(shotlistId: string, newName: string): void {
    const original = this.shotlists().find(sl => sl.id === shotlistId);
    if (!original) return;

    const duplicated: Shotlist = {
      ...original,
      id: this.generateId(),
      name: newName,
      createdAt: new Date(),
      updatedAt: new Date(),
      shots: original.shots.map(shot => ({
        ...shot,
        id: this.generateId()
      }))
    };

    this.shotlists.update(shotlists => [...shotlists, duplicated]);
    this.saveData();
    this.addUndoAction({
      type: 'create',
      entityType: 'shotlist',
      entityId: duplicated.id,
      newState: duplicated,
      timestamp: new Date()
    });
  }

  exportShotlistJSON(shotlistId: string): void {
    const shotlist = this.shotlists().find(sl => sl.id === shotlistId);
    if (!shotlist) return;

    const dataStr = JSON.stringify(shotlist, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${shotlist.name}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  exportShotlistCSV(shotlistId: string): void {
    const shotlist = this.shotlists().find(sl => sl.id === shotlistId);
    if (!shotlist) return;

    const headers = ['Scene', 'Shot Number', 'Description', 'Shot Size', 'Movement', 'Equipment', 'Location', 'Talent', 'Duration', 'Priority', 'Notes', 'Status'];
    const csvContent = [
      headers.join(','),
      ...shotlist.shots.map(shot => [
        shot.scene,
        shot.shotNumber,
        shot.description,
        shot.shotSize,
        shot.movement,
        shot.equipment,
        shot.location,
        shot.talent,
        shot.duration,
        shot.priority,
        shot.notes,
        shot.status
      ].map(field => `"${field}"`).join(','))
    ].join('\n');

    const dataBlob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${shotlist.name}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
