import { Platform } from 'react-native';

/**
 * Camera error types for consistent error handling
 */
export interface CameraError {
  type: 'MODULE_MISSING' | 'PERMISSION_DENIED' | 'PLATFORM_UNSUPPORTED';
  message: string;
  resolution: string;
}

/**
 * Camera availability information
 */
export interface CameraAvailability {
  isAvailable: boolean;
  hasPermissions: boolean;
  errorMessage?: string;
}

/**
 * Camera state model for tracking camera module status
 */
export interface CameraState {
  isLoading: boolean;
  isAvailable: boolean;
  hasPermission: boolean | null;
  module: any | null;
  CameraComponent: any | null;
  isModern: boolean;
  error: CameraError | null;
  platform: 'web' | 'ios' | 'android';
}

/**
 * Platform detection service for safe camera module handling
 */
export class PlatformService {
  /**
   * Check if running on web platform
   */
  static isWeb(): boolean {
    return Platform.OS === 'web';
  }

  /**
   * Check if running on native platform (iOS or Android)
   */
  static isNative(): boolean {
    return Platform.OS === 'ios' || Platform.OS === 'android';
  }

  /**
   * Get current platform string
   */
  static getCurrentPlatform(): 'web' | 'ios' | 'android' {
    if (Platform.OS === 'web') return 'web';
    if (Platform.OS === 'ios') return 'ios';
    return 'android';
  }

  /**
   * Check if camera is theoretically supported on current platform
   */
  static async isCameraSupported(): Promise<boolean> {
    // Camera is not supported on web in Expo Go
    if (this.isWeb()) {
      return false;
    }

    // Camera is supported on native platforms
    return this.isNative();
  }

  /**
   * Get comprehensive camera availability information
   */
  static async getCameraAvailability(): Promise<CameraAvailability> {
    try {
      // Check platform support first
      const isSupported = await this.isCameraSupported();

      if (!isSupported) {
        return {
          isAvailable: false,
          hasPermissions: false,
          errorMessage: `Camera not supported on ${Platform.OS} platform`
        };
      }

      // Try to dynamically import camera module
      try {
        const cameraModule = await import('expo-camera');

        // Check if the module loaded successfully
        if (!cameraModule || !cameraModule.Camera) {
          return {
            isAvailable: false,
            hasPermissions: false,
            errorMessage: 'Camera module loaded but Camera component not found'
          };
        }

        // Try to check permissions
        try {
          const { status } = await cameraModule.Camera.getCameraPermissionsAsync();
          return {
            isAvailable: true,
            hasPermissions: status === 'granted',
            errorMessage: status !== 'granted' ? 'Camera permissions not granted' : undefined
          };
        } catch (permissionError) {
          // Permissions check failed, but module is available
          return {
            isAvailable: true,
            hasPermissions: false,
            errorMessage: 'Unable to check camera permissions'
          };
        }
      } catch (importError) {
        return {
          isAvailable: false,
          hasPermissions: false,
          errorMessage: `Failed to load camera module: ${importError instanceof Error ? importError.message : 'Unknown error'}`
        };
      }
    } catch (error) {
      return {
        isAvailable: false,
        hasPermissions: false,
        errorMessage: `Camera availability check failed: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  /**
   * Create a standardized camera error
   */
  static createCameraError(
    type: CameraError['type'],
    message: string,
    resolution: string
  ): CameraError {
    return { type, message, resolution };
  }

  /**
   * Get platform-specific error messages and resolutions
   */
  static getPlatformSpecificError(): CameraError {
    const platform = this.getCurrentPlatform();

    switch (platform) {
      case 'web':
        return this.createCameraError(
          'PLATFORM_UNSUPPORTED',
          'Camera functionality is not available in web browsers with Expo Go',
          'Use a native device or emulator to access camera features, or build a custom development client'
        );

      case 'ios':
      case 'android':
        return this.createCameraError(
          'MODULE_MISSING',
          'Camera module is not properly configured for native platforms',
          'Ensure expo-camera is installed and rebuild the app, or use Expo Go with matching SDK version'
        );

      default:
        return this.createCameraError(
          'PLATFORM_UNSUPPORTED',
          'Unknown platform detected',
          'Please use a supported platform (iOS, Android, or Web)'
        );
    }
  }
}

/**
 * Initial camera state factory
 */
export function createInitialCameraState(): CameraState {
  return {
    isLoading: true,
    isAvailable: false,
    hasPermission: null,
    module: null,
    CameraComponent: null,
    isModern: false,
    error: null,
    platform: PlatformService.getCurrentPlatform()
  };
}

/**
 * Utility to safely check if we're in a development environment
 */
export function isDevelopment(): boolean {
  return __DEV__ ?? false;
}

/**
 * Log camera-related information in development
 */
export function logCameraInfo(message: string, data?: any): void {
  if (isDevelopment()) {
    console.log(`[Camera] ${message}`, data || '');
  }
}

/**
 * Log camera-related warnings
 */
export function logCameraWarning(message: string, error?: any): void {
  if (isDevelopment()) {
    console.warn(`[Camera Warning] ${message}`, error || '');
  }
}