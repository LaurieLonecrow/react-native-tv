import { Platform } from 'react-native';

export class TVFocusManager {
  private static instance: TVFocusManager;
  private currentFocusIndex: number = 0;
  private focusableElements: any[] = [];
  private onFocusChange?: (index: number) => void;

  private constructor() {}

  static getInstance(): TVFocusManager {
    if (!TVFocusManager.instance) {
      TVFocusManager.instance = new TVFocusManager();
    }
    return TVFocusManager.instance;
  }

  // Register focusable elements
  registerFocusableElements(elements: any[], onFocusChange?: (index: number) => void) {
    this.focusableElements = elements;
    this.onFocusChange = onFocusChange;
    this.currentFocusIndex = 0;
  }

  // Navigate focus
  navigateFocus(direction: 'up' | 'down' | 'left' | 'right' | 'next' | 'previous') {
    if (this.focusableElements.length === 0) return;

    const totalElements = this.focusableElements.length;
    let newIndex = this.currentFocusIndex;

    switch (direction) {
      case 'up':
        newIndex = Math.max(0, this.currentFocusIndex - 1);
        break;
      case 'down':
        newIndex = Math.min(totalElements - 1, this.currentFocusIndex + 1);
        break;
      case 'left':
        newIndex = Math.max(0, this.currentFocusIndex - 1);
        break;
      case 'right':
        newIndex = Math.min(totalElements - 1, this.currentFocusIndex + 1);
        break;
      case 'next':
        newIndex = (this.currentFocusIndex + 1) % totalElements;
        break;
      case 'previous':
        newIndex = this.currentFocusIndex === 0 ? totalElements - 1 : this.currentFocusIndex - 1;
        break;
    }

    this.setFocus(newIndex);
  }

  // Set focus to specific index
  setFocus(index: number) {
    if (index >= 0 && index < this.focusableElements.length) {
      this.currentFocusIndex = index;
      
      // Focus the element
      const element = this.focusableElements[index];
      if (element && element.focus) {
        element.focus();
      }

      // Notify focus change
      if (this.onFocusChange) {
        this.onFocusChange(index);
      }
    }
  }

  // Get current focus index
  getCurrentFocusIndex(): number {
    return this.currentFocusIndex;
  }

  // Clear focus
  clearFocus() {
    this.focusableElements = [];
    this.currentFocusIndex = 0;
    this.onFocusChange = undefined;
  }

  // Check if running on TV platform
  static isTVPlatform(): boolean {
    return Platform.OS === 'web' || Platform.OS === 'ios';
  }

  // Handle TV remote key events
  static handleTVKeyEvent(keyCode: string, callback?: (direction: string) => void) {
    if (!TVFocusManager.isTVPlatform()) return;

    const keyMap: { [key: string]: string } = {
      'ArrowUp': 'up',
      'ArrowDown': 'down',
      'ArrowLeft': 'left',
      'ArrowRight': 'right',
      'Enter': 'select',
      'Escape': 'back',
    };

    const direction = keyMap[keyCode];
    if (direction && callback) {
      callback(direction);
    }
  }
}

export default TVFocusManager;
