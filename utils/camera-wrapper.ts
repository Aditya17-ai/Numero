import {
  CameraError,
  CameraState,
  createInitialCameraState,
  logCameraInfo,
  logCameraWarning,
  PlatformService
} from './platform-detection';

/**
 * Camera module wrapper interface
 */
export interface CameraWrapper {
  loadCameraModule(): Promise<any | null>;
  requestPermissions(): Promise<boolean>;
  isReady(): boolean;
  getErrorState(): CameraError | null;
  getCameraState(): CameraState;
}

/**
 * Safe camera module wrapper implementation
 */
export class SafeCameraWrapper implements CameraWrapper {
  private state: CameraState;
  private cameraModule: any = null;

  constructor() {
    this.state = createInitialCameraState();
    logCameraInfo('SafeCameraWrapper initialized', { platform: this.state.platform });
  }

  /**
   * Safely load the camera module using dynamic imports
   */
  async loadCameraModule(): Promise<any | null> {
    if (this.cameraModule) {
      logCameraInfo('Camera module already loaded');
      return this.cameraModule;
    }

    this.state.isLoading = true;
    this.state.error = null;

    try {
      // For web platform, skip camera loading entirely
      if (PlatformService.isWeb()) {
        const error = PlatformService.getPlatformSpecificError();
        this.state.error = error;
        this.state.isAvailable = false;
        this.state.isLoading = false;

        logCameraInfo('Skipping camera load on web platform - not supported');
        return null;
      }

      // Check platform support for native platforms
      const isSupported = await PlatformService.isCameraSupported();

      if (!isSupported) {
        const error = PlatformService.getPlatformSpecificError();
        this.state.error = error;
        this.state.isAvailable = false;
        this.state.isLoading = false;

        logCameraWarning('Camera not supported on current platform', error);
        return null;
      }

      // Attempt dynamic import for native platforms only
      logCameraInfo('Attempting to load camera module for native platform...');
      const module = await import('expo-camera');

      // Check for different possible Camera exports (API changes between versions)
      // Prioritize CameraView (modern API)
      const CameraViewComponent = module.CameraView || module.default?.CameraView;
      const LegacyCameraComponent = module.Camera || module.default?.Camera;

      const CameraComponent = CameraViewComponent || LegacyCameraComponent;

      if (!module || !CameraComponent) {
        const error = PlatformService.createCameraError(
          'MODULE_MISSING',
          'Camera module imported but Camera component not found',
          'Ensure expo-camera is properly installed and compatible with your Expo SDK version. Try: npx expo install expo-camera'
        );

        this.state.error = error;
        this.state.isAvailable = false;
        this.state.isLoading = false;

        logCameraWarning('Camera component not found in module', error);
        return null;
      }

      // Attach the Camera component to the module for consistent access
      // Note: We avoid mutating the module directly as namespaces can be read-only

      // Successfully loaded
      this.cameraModule = module;
      this.state.module = module;
      this.state.CameraComponent = CameraComponent;
      this.state.isModern = !!CameraViewComponent; // Flag if we are using modern API
      this.state.isAvailable = true;
      this.state.isLoading = false;

      logCameraInfo('Camera module loaded successfully for native platform');
      return module;

    } catch (error) {
      const cameraError = PlatformService.createCameraError(
        'MODULE_MISSING',
        `Failed to import camera module: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'Check that expo-camera is installed and rebuild the app, or use Expo Go with matching SDK'
      );

      this.state.error = cameraError;
      this.state.isAvailable = false;
      this.state.isLoading = false;

      logCameraWarning('Failed to load camera module', cameraError);
      return null;
    }
  }

  /**
   * Request camera permissions safely
   */
  async requestPermissions(): Promise<boolean> {
    try {
      // Ensure module is loaded first
      const module = await this.loadCameraModule();

      if (!module) {
        logCameraWarning('Cannot request permissions: camera module not available');
        return false;
      }

      logCameraInfo('Requesting camera permissions...');
      logCameraInfo('Requesting camera permissions...');

      const requestPerms = module.requestCameraPermissionsAsync ||
        module.Camera?.requestCameraPermissionsAsync ||
        this.state.CameraComponent?.requestCameraPermissionsAsync;

      if (!requestPerms) {
        logCameraWarning('Cannot request permissions: requestCameraPermissionsAsync not found');
        return false;
      }

      const { status } = await requestPerms();

      this.state.hasPermission = status === 'granted';

      if (status === 'granted') {
        logCameraInfo('Camera permissions granted');
      } else {
        const error = PlatformService.createCameraError(
          'PERMISSION_DENIED',
          `Camera permission ${status}`,
          'Please grant camera permissions in your device settings to use camera features'
        );

        this.state.error = error;
        logCameraWarning('Camera permissions denied', { status });
      }

      return status === 'granted';

    } catch (error) {
      const cameraError = PlatformService.createCameraError(
        'PERMISSION_DENIED',
        `Permission request failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'Unable to request camera permissions. Check device settings and app permissions.'
      );

      this.state.error = cameraError;
      this.state.hasPermission = false;

      logCameraWarning('Permission request failed', cameraError);
      return false;
    }
  }

  /**
   * Check if camera is ready for use
   */
  isReady(): boolean {
    return this.state.isAvailable &&
      this.state.hasPermission === true &&
      this.state.module !== null &&
      !this.state.isLoading;
  }

  /**
   * Get current error state
   */
  getErrorState(): CameraError | null {
    return this.state.error;
  }

  /**
   * Get complete camera state
   */
  getCameraState(): CameraState {
    return { ...this.state };
  }

  /**
   * Reset camera state (useful for retrying)
   */
  reset(): void {
    logCameraInfo('Resetting camera wrapper state');
    this.state = createInitialCameraState();
    this.cameraModule = null;
  }

  /**
   * Get camera module if available (for direct access)
   */
  getModule(): any | null {
    return this.cameraModule;
  }

  /**
   * Check permissions without requesting them
   */
  async checkPermissions(): Promise<boolean> {
    try {
      const module = await this.loadCameraModule();

      if (!module) {
        return false;
      }

      const getPerms = module.getCameraPermissionsAsync ||
        module.Camera?.getCameraPermissionsAsync ||
        this.state.CameraComponent?.getCameraPermissionsAsync;

      if (!getPerms) {
        return false;
      }

      const { status } = await getPerms();
      this.state.hasPermission = status === 'granted';

      return status === 'granted';

    } catch (error) {
      logCameraWarning('Failed to check permissions', error);
      this.state.hasPermission = false;
      return false;
    }
  }
}

/**
 * Global camera wrapper instance (singleton pattern)
 */
let globalCameraWrapper: SafeCameraWrapper | null = null;

/**
 * Get or create the global camera wrapper instance
 */
export function getCameraWrapper(): SafeCameraWrapper {
  if (!globalCameraWrapper) {
    globalCameraWrapper = new SafeCameraWrapper();
  }
  return globalCameraWrapper;
}

/**
 * Utility function to safely initialize camera
 */
export async function initializeCamera(): Promise<{
  success: boolean;
  module: any | null;
  error: CameraError | null;
}> {
  const wrapper = getCameraWrapper();

  try {
    const module = await wrapper.loadCameraModule();

    if (module) {
      const hasPermissions = await wrapper.requestPermissions();

      return {
        success: hasPermissions,
        module: hasPermissions ? module : null,
        error: wrapper.getErrorState()
      };
    } else {
      return {
        success: false,
        module: null,
        error: wrapper.getErrorState()
      };
    }
  } catch (error) {
    const cameraError = PlatformService.createCameraError(
      'MODULE_MISSING',
      `Camera initialization failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      'Please check your camera setup and try again'
    );

    return {
      success: false,
      module: null,
      error: cameraError
    };
  }
}