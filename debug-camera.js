
const { Camera, CameraView } = require('expo-camera');
console.log('Camera:', Camera);
console.log('Camera type:', typeof Camera);
console.log('CameraView:', CameraView);
console.log('CameraView type:', typeof CameraView);
console.log('Default export:', require('expo-camera').default);

try {
    console.log('Keys:', Object.keys(require('expo-camera')));
} catch (e) {
    console.log('Error getting keys:', e);
}
