import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getCameraWrapper } from '@/utils/camera-wrapper';
import { CameraState } from '@/utils/platform-detection';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function PalmCameraScreen() {
  const [cameraState, setCameraState] = useState<CameraState | null>(null);
  const [type, setType] = useState<any>('back'); // Default to string 'back' for modern API
  const [isCameraReady, setIsCameraReady] = useState(false);
  const cameraRef = useRef<any | null>(null);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];
  const router = useRouter();

  useEffect(() => {
    (async () => {
      try {
        const cameraWrapper = getCameraWrapper();

        // Load camera module safely
        const module = await cameraWrapper.loadCameraModule();

        if (module) {
          // Request permissions
          const hasPermissions = await cameraWrapper.requestPermissions();

          if (cameraState?.isModern) {
            setType('back');
          } else {
            if (module.CameraType) {
              setType(module.CameraType.back);
            } else {
              setType('back');
            }
          }
        }

        // Update state with current camera status
        setCameraState(cameraWrapper.getCameraState());

      } catch (error) {
        console.warn('Camera initialization failed:', error);
        const cameraWrapper = getCameraWrapper();
        setCameraState(cameraWrapper.getCameraState());
      }
    })();
  }, []);

  const takePicture = async () => {
    const cameraWrapper = getCameraWrapper();

    if (!cameraWrapper.isReady()) {
      const error = cameraWrapper.getErrorState();
      Alert.alert(
        'Camera not available',
        error?.message || 'Camera is not ready. Please check permissions and try again.',
        [
          { text: 'OK' },
          {
            text: 'Retry',
            onPress: () => {
              // Retry camera initialization
              cameraWrapper.reset();
              window.location.reload(); // Simple retry for now
            }
          }
        ]
      );
      return;
    }

    if (!cameraRef.current || !isCameraReady) return;

    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.7, base64: false });
      setPhotoUri(photo.uri);
      setAnalysisResult(null);
    } catch (e) {
      Alert.alert('Error', 'Failed to take picture');
    }
  };

  const analyzePalm = async () => {
    if (!photoUri) return;
    // Placeholder for palm-reading model integration.
    // Replace this with real ML model inference later.
    setAnalyzing(true);
    setTimeout(() => {
      setAnalysisResult({
        dominantLines: 'Clear Life Line, Moderate Heart Line',
        luckScore: 7,
        message: 'Sample analysis: You are likely to have stable relationships and good intuition. Replace this with real model output.'
      });
      setAnalyzing(false);
    }, 1400);
  };

  const SERVER_URL = 'https://example.com/api/analyze-palm'; // Replace with your server URL

  const uploadAndAnalyze = async () => {
    if (!photoUri) return;
    setAnalyzing(true);
    try {
      const formData = new FormData();
      const filename = photoUri.split('/').pop() || 'palm.jpg';
      formData.append('file', {
        uri: photoUri,
        name: filename,
        type: 'image/jpeg',
      } as any);

      const resp = await fetch(SERVER_URL, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
        },
      });

      if (!resp.ok) {
        throw new Error(`Server returned ${resp.status}`);
      }

      const data = await resp.json();
      setAnalysisResult(data);
    } catch (err) {
      Alert.alert('Upload failed', err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setAnalyzing(false);
    }
  };

  // Show loading state while camera is initializing
  if (!cameraState || cameraState.isLoading) {
    return (
      <ThemedView style={styles.centered}>
        <ActivityIndicator size="large" color={themeColors.tint} />
        <ThemedText style={{ marginTop: 16 }}>Initializing camera...</ThemedText>
      </ThemedView>
    );
  }

  // Show error state if camera is not available
  if (!cameraState.isAvailable) {
    const error = cameraState.error;
    return (
      <ThemedView style={styles.centered}>
        <ThemedText type="defaultSemiBold" style={{ textAlign: 'center', marginBottom: 16 }}>
          Camera Not Available
        </ThemedText>
        <ThemedText style={{ textAlign: 'center', opacity: 0.8, marginBottom: 8 }}>
          {error?.message || 'Camera functionality is not supported on this platform.'}
        </ThemedText>
        <ThemedText style={{ textAlign: 'center', opacity: 0.6, fontSize: 14, marginBottom: 24 }}>
          {error?.resolution || 'Please use a native device to access camera features.'}
        </ThemedText>

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: themeColors.tint }]}
          onPress={() => router.push('/(tabs)/numerology')}
        >
          <ThemedText style={{ color: '#fff' }}>Go to Numerology</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  // Show permission request if needed
  if (cameraState.hasPermission === false) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText type="defaultSemiBold" style={{ textAlign: 'center', marginBottom: 16 }}>
          Camera Permission Required
        </ThemedText>
        <ThemedText style={{ textAlign: 'center', opacity: 0.8, marginBottom: 24 }}>
          Please grant camera permissions to use palm reading features.
        </ThemedText>

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: themeColors.tint }]}
          onPress={async () => {
            const cameraWrapper = getCameraWrapper();
            await cameraWrapper.requestPermissions();
            setCameraState(cameraWrapper.getCameraState());
          }}
        >
          <ThemedText style={{ color: '#fff' }}>Grant Permission</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, { borderColor: themeColors.tint, marginTop: 12 }]}
          onPress={() => router.push('/(tabs)/numerology')}
        >
          <ThemedText style={[styles.controlText, { color: themeColors.text }]}>Skip to Numerology</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {!photoUri ? (
        <View style={styles.cameraContainer}>
          {cameraState.module && cameraState.CameraComponent ? (
            cameraState.isModern ? (
              // Modern CameraView API
              <cameraState.CameraComponent
                style={styles.camera}
                facing={type as any}
                ref={(ref: any) => (cameraRef.current = ref)}
                onCameraReady={() => setIsCameraReady(true)}
              />
            ) : (
              // Legacy Camera API
              <cameraState.CameraComponent
                style={styles.camera}
                type={type}
                ref={(ref: any) => (cameraRef.current = ref)}
                onCameraReady={() => setIsCameraReady(true)}
              />
            )
          ) : (
            <View style={[styles.camera, { justifyContent: 'center', alignItems: 'center' }]}>
              <ThemedText>Camera not available</ThemedText>
            </View>
          )}
          <View style={styles.controls}>
            <TouchableOpacity
              style={[styles.controlButton, { backgroundColor: themeColors.tint }]}
              onPress={() => {
                const currentType = type;
                if (cameraState.isModern) {
                  // Modern API uses strings 'front' | 'back'
                  setType(currentType === 'back' ? 'front' : 'back');
                } else {
                  // Legacy API
                  if (!cameraState.module) return;
                  const CameraType = cameraState.module.CameraType;
                  if (CameraType) {
                    setType(currentType === CameraType.back ? CameraType.front : CameraType.back);
                  } else {
                    // Fallback
                    setType(currentType === 'back' ? 'front' : 'back');
                  }
                }
              }}>
              <ThemedText style={styles.controlText}>Flip</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.captureButton, { backgroundColor: themeColors.tint }]}
              onPress={takePicture}
              disabled={!isCameraReady}
            />
            <TouchableOpacity
              style={[styles.controlButton, { borderColor: themeColors.tint }]}
              onPress={() => router.push('/(tabs)/numerology')}
            >
              <ThemedText style={[styles.controlText, { color: themeColors.text }]}>Back</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.previewContainer}>
          <Image source={{ uri: photoUri }} style={styles.previewImage} />
          <View style={styles.previewActions}>
            <TouchableOpacity style={[styles.actionButton, { borderColor: themeColors.tint }]} onPress={() => setPhotoUri(null)}>
              <ThemedText>Retake</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: themeColors.tint }]} onPress={analyzePalm}>
              {analyzing ? <ActivityIndicator color="#fff" /> : <ThemedText style={{ color: '#fff' }}>Analyze Palm</ThemedText>}
            </TouchableOpacity>
          </View>

          {analysisResult && (
            <View style={styles.resultCard}>
              <ThemedText type="defaultSemiBold">Palm Analysis</ThemedText>
              <Text style={{ marginTop: 8 }}>{analysisResult.dominantLines}</Text>
              <Text>Luck score: {analysisResult.luckScore}/10</Text>
              <Text style={{ marginTop: 8 }}>{analysisResult.message}</Text>
            </View>
          )}
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  cameraContainer: { flex: 1 },
  camera: { flex: 1 },
  controls: { position: 'absolute', bottom: 30, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  controlButton: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1 },
  controlText: { fontWeight: '600' },
  captureButton: { width: 68, height: 68, borderRadius: 34, borderWidth: 4, borderColor: '#fff' },
  previewContainer: { flex: 1, padding: 16 },
  previewImage: { width: '100%', height: 360, borderRadius: 12, backgroundColor: '#000' },
  previewActions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  actionButton: { paddingHorizontal: 16, paddingVertical: 12, borderRadius: 10, borderWidth: 1 },
  resultCard: { marginTop: 16, padding: 12, borderRadius: 10, backgroundColor: 'rgba(0,0,0,0.03)' },
});
