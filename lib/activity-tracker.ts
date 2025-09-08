'use client';

class ActivityTracker {
  private static instance: ActivityTracker;
  private lastActivity: number = Date.now();
  private activityTimeout: NodeJS.Timeout | null = null;
  private onInactivityCallback: (() => void) | null = null;
  private inactivityThreshold: number = 30 * 60 * 1000; // 30 minutes par défaut

  private constructor() {
    if (typeof window !== 'undefined') {
      // Écouter les événements d'activité utilisateur
      const events = [
        'mousedown', 'mousemove', 'keypress', 'scroll', 
        'touchstart', 'click', 'focus', 'blur'
      ];
      
      events.forEach(event => {
        document.addEventListener(event, this.updateActivity.bind(this), true);
      });
      
      // Démarrer le monitoring d'inactivité
      this.startInactivityTimer();
    }
  }

  static getInstance(): ActivityTracker {
    if (!ActivityTracker.instance) {
      ActivityTracker.instance = new ActivityTracker();
    }
    return ActivityTracker.instance;
  }

  private updateActivity() {
    this.lastActivity = Date.now();
    this.resetInactivityTimer();
    
    // Sauvegarder l'heure de dernière activité
    if (typeof window !== 'undefined') {
      localStorage.setItem('last_activity', this.lastActivity.toString());
    }
  }

  private startInactivityTimer() {
    this.activityTimeout = setTimeout(() => {
      if (this.onInactivityCallback) {
        console.log('User inactive for too long, triggering callback');
        this.onInactivityCallback();
      }
    }, this.inactivityThreshold);
  }

  private resetInactivityTimer() {
    if (this.activityTimeout) {
      clearTimeout(this.activityTimeout);
    }
    this.startInactivityTimer();
  }

  setInactivityThreshold(milliseconds: number) {
    this.inactivityThreshold = milliseconds;
    this.resetInactivityTimer();
  }

  setOnInactivityCallback(callback: () => void) {
    this.onInactivityCallback = callback;
  }

  getLastActivity(): number {
    return this.lastActivity;
  }

  isActive(): boolean {
    const now = Date.now();
    return (now - this.lastActivity) < this.inactivityThreshold;
  }

  getTimeSinceLastActivity(): number {
    return Date.now() - this.lastActivity;
  }

  // Vérifier si l'utilisateur était actif récemment lors du chargement de la page
  wasRecentlyActive(): boolean {
    if (typeof window === 'undefined') return false;
    
    const storedActivity = localStorage.getItem('last_activity');
    if (!storedActivity) return false;
    
    const lastActivity = parseInt(storedActivity);
    const timeDiff = Date.now() - lastActivity;
    
    // Considérer comme récemment actif si moins de 1 heure
    return timeDiff < 60 * 60 * 1000;
  }
}

export const activityTracker = ActivityTracker.getInstance();