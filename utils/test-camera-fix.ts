/**
 * Simple test script to verify camera fix is working
 */
import { getCameraWrapper } from './camera-wrapper';
import { PlatformService } from './platform-detection';

export async function testCameraFix() {
  console.log('🧪 Testing Camera Fix...');
  
  // Test platform detection
  console.log('📱 Platform Detection:');
  console.log(`  - Current platform: ${PlatformService.getCurrentPlatform()}`);
  console.log(`  - Is web: ${PlatformService.isWeb()}`);
  console.log(`  - Is native: ${PlatformService.isNative()}`);
  console.log(`  - Camera supported: ${await PlatformService.isCameraSupported()}`);
  
  // Test camera wrapper
  console.log('\n📷 Camera Wrapper:');
  const wrapper = getCameraWrapper();
  
  try {
    const module = await wrapper.loadCameraModule();
    const state = wrapper.getCameraState();
    
    console.log(`  - Module loaded: ${module ? 'Yes' : 'No'}`);
    console.log(`  - Is available: ${state.isAvailable}`);
    console.log(`  - Platform: ${state.platform}`);
    console.log(`  - Error: ${state.error ? state.error.message : 'None'}`);
    
    if (state.error) {
      console.log(`  - Resolution: ${state.error.resolution}`);
    }
    
  } catch (error) {
    console.log(`  - Test failed: ${error}`);
  }
  
  console.log('\n✅ Camera fix test completed!');
}

// Export for use in development
if (typeof window !== 'undefined') {
  (window as any).testCameraFix = testCameraFix;
}