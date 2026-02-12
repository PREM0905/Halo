/**
 * Pose Detection & Body Landmark Tracking
 * 
 * This module provides real-time pose detection and body landmark tracking
 * using MediaPipe Pose and TensorFlow.js for cultural filter overlays.
 * 
 * Features:
 * - Face detection with precise landmark coordinates
 * - Upper body pose (shoulders, torso, hips)
 * - Real-time landmark tracking (30 FPS target)
 * - Transform calculation for overlay positioning
 * - Support for both front and rear cameras
 */

import { PoseLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';
import type { AnchorPoint, OverlayAsset } from '@/lib/config/filters/india';

// ============================================
// TYPE DEFINITIONS
// ============================================

export interface LandmarkPosition {
  x: number; // Normalized 0-1
  y: number; // Normalized 0-1
  z?: number; // Depth (optional)
  visibility?: number; // 0-1 confidence
}

export interface BodyLandmarks {
  // Face
  nose: LandmarkPosition;
  leftEye: LandmarkPosition;
  rightEye: LandmarkPosition;
  
  // Upper body
  leftShoulder: LandmarkPosition;
  rightShoulder: LandmarkPosition;
  leftElbow: LandmarkPosition;
  rightElbow: LandmarkPosition;
  
  // Core
  leftHip: LandmarkPosition;
  rightHip: LandmarkPosition;
  
  // Calculated points
  shoulders: LandmarkPosition; // Midpoint of left & right shoulders
  torso: LandmarkPosition; // Center of upper body
  hips: LandmarkPosition; // Midpoint of left & right hips
  face: LandmarkPosition; // Face center
}

export interface OverlayTransform {
  x: number; // Pixel coordinates
  y: number;
  width: number;
  height: number;
  rotation: number; // Degrees
  scale: number; // Multiplier
  opacity: number; // 0-1
  blendMode: string;
  zIndex: number;
}

// ============================================
// MEDIAPIPE POSE DETECTOR
// ============================================

let poseLandmarker: PoseLandmarker | null = null;
let isInitializing = false;

/**
 * Initialize MediaPipe Pose Landmarker
 */
export async function initializePoseDetection(): Promise<boolean> {
  if (poseLandmarker) return true;
  if (isInitializing) {
    // Wait for initialization to complete
    await new Promise(resolve => setTimeout(resolve, 500));
    return !!poseLandmarker;
  }
  
  try {
    isInitializing = true;
    console.log('[PoseDetection] Initializing MediaPipe Pose...');
    
    const vision = await FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
    );
    
    poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
        delegate: "GPU"
      },
      runningMode: "VIDEO",
      numPoses: 1, // Track single person
      minPoseDetectionConfidence: 0.5,
      minPosePresenceConfidence: 0.5,
      minTrackingConfidence: 0.5
    });
    
    console.log('[PoseDetection] MediaPipe Pose initialized successfully');
    return true;
  } catch (error) {
    console.error('[PoseDetection] Failed to initialize:', error);
    return false;
  } finally {
    isInitializing = false;
  }
}

/**
 * Detect pose landmarks from video element
 */
export async function detectPoseLandmarks(
  video: HTMLVideoElement,
  timestamp?: number
): Promise<BodyLandmarks | null> {
  if (!poseLandmarker) {
    await initializePoseDetection();
    if (!poseLandmarker) return null;
  }
  
  try {
    const startTime = timestamp || performance.now();
    const results = poseLandmarker.detectForVideo(video, startTime);
    
    if (!results.landmarks || results.landmarks.length === 0) {
      // No person detected, return fallback estimation
      return estimateBodyLandmarks(video);
    }
    
    const landmarks = results.landmarks[0]; // First detected person
    
    // Extract key landmarks (MediaPipe Pose indices)
    // Reference: https://google.github.io/mediapipe/solutions/pose.html
    const nose = landmarks[0];
    const leftEye = landmarks[2];
    const rightEye = landmarks[5];
    const leftShoulder = landmarks[11];
    const rightShoulder = landmarks[12];
    const leftElbow = landmarks[13];
    const rightElbow = landmarks[14];
    const leftHip = landmarks[23];
    const rightHip = landmarks[24];
    
    // Calculate derived positions
    const shoulders = {
      x: (leftShoulder.x + rightShoulder.x) / 2,
      y: (leftShoulder.y + rightShoulder.y) / 2,
      z: (leftShoulder.z! + rightShoulder.z!) / 2,
      visibility: Math.min(leftShoulder.visibility!, rightShoulder.visibility!)
    };
    
    const hips = {
      x: (leftHip.x + rightHip.x) / 2,
      y: (leftHip.y + rightHip.y) / 2,
      z: (leftHip.z! + rightHip.z!) / 2,
      visibility: Math.min(leftHip.visibility!, rightHip.visibility!)
    };
    
    const torso = {
      x: (shoulders.x + hips.x) / 2,
      y: (shoulders.y + hips.y) / 2,
      z: ((shoulders.z || 0) + (hips.z || 0)) / 2,
      visibility: Math.min(shoulders.visibility || 1, hips.visibility || 1)
    };
    
    const face = {
      x: (leftEye.x + rightEye.x + nose.x) / 3,
      y: (leftEye.y + rightEye.y + nose.y) / 3,
      z: (leftEye.z! + rightEye.z! + nose.z!) / 3,
      visibility: Math.min(leftEye.visibility!, rightEye.visibility!, nose.visibility!)
    };
    
    return {
      nose,
      leftEye,
      rightEye,
      leftShoulder,
      rightShoulder,
      leftElbow,
      rightElbow,
      leftHip,
      rightHip,
      shoulders,
      torso,
      hips,
      face
    };
  } catch (error) {
    console.error('[PoseDetection] Detection error:', error);
    return estimateBodyLandmarks(video);
  }
}

/**
 * Fallback: Estimate body landmarks when detection fails
 * Uses simple heuristics based on typical human proportions
 */
function estimateBodyLandmarks(_video: HTMLVideoElement): BodyLandmarks {
  // Assume person is centered and upright
  const centerX = 0.5;
  const faceY = 0.20; // Face at 20% from top
  const shoulderY = 0.35; // Shoulders at 35% from top
  const torsoY = 0.50; // Torso center at 50%
  const hipY = 0.65; // Hips at 65% from top
  
  const shoulderWidth = 0.25; // 25% of frame width
  const faceWidth = 0.12;
  
  return {
    nose: { x: centerX, y: faceY, z: 0, visibility: 0.5 },
    leftEye: { x: centerX - faceWidth / 2, y: faceY - 0.02, z: 0, visibility: 0.5 },
    rightEye: { x: centerX + faceWidth / 2, y: faceY - 0.02, z: 0, visibility: 0.5 },
    leftShoulder: { x: centerX - shoulderWidth / 2, y: shoulderY, z: 0, visibility: 0.5 },
    rightShoulder: { x: centerX + shoulderWidth / 2, y: shoulderY, z: 0, visibility: 0.5 },
    leftElbow: { x: centerX - shoulderWidth / 2 - 0.05, y: shoulderY + 0.15, z: 0, visibility: 0.5 },
    rightElbow: { x: centerX + shoulderWidth / 2 + 0.05, y: shoulderY + 0.15, z: 0, visibility: 0.5 },
    leftHip: { x: centerX - shoulderWidth / 3, y: hipY, z: 0, visibility: 0.5 },
    rightHip: { x: centerX + shoulderWidth / 3, y: hipY, z: 0, visibility: 0.5 },
    shoulders: { x: centerX, y: shoulderY, z: 0, visibility: 0.5 },
    torso: { x: centerX, y: torsoY, z: 0, visibility: 0.5 },
    hips: { x: centerX, y: hipY, z: 0, visibility: 0.5 },
    face: { x: centerX, y: faceY, z: 0, visibility: 0.5 }
  };
}

// ============================================
// OVERLAY POSITIONING & TRANSFORMS
// ============================================

/**
 * Calculate overlay transform based on anchor points and body landmarks
 */
export function calculateOverlayTransform(
  asset: OverlayAsset,
  landmarks: BodyLandmarks,
  videoWidth: number,
  videoHeight: number
): OverlayTransform {
  // Get primary anchor point position
  const anchorPosition = getAnchorPointPosition(
    asset.anchorPoints[0],
    landmarks,
    videoWidth,
    videoHeight
  );
  
  // Calculate scale based on body size
  const bodyScale = calculateBodyScale(landmarks, videoWidth, videoHeight);
  const finalScale = (asset.scale || 1.0) * bodyScale;
  
  // Calculate rotation based on shoulder angle
  const rotation = asset.rotation || 0;
  const shoulderRotation = calculateShoulderRotation(landmarks);
  const finalRotation = rotation + shoulderRotation;
  
  // Calculate dimensions based on asset type
  let width, height;
  switch (asset.type) {
    case 'headwear':
      width = videoWidth * 0.3 * finalScale;
      height = width; // Square aspect ratio
      break;
    case 'dress':
      width = videoWidth * 0.6 * finalScale;
      height = videoHeight * 0.7 * finalScale;
      break;
    case 'accessory':
      width = videoWidth * 0.2 * finalScale;
      height = width;
      break;
    case 'background':
      width = videoWidth;
      height = videoHeight;
      break;
    default:
      width = videoWidth * 0.4 * finalScale;
      height = videoHeight * 0.5 * finalScale;
  }
  
  // Apply offsets
  const x = anchorPosition.x + (asset.offsetX || 0);
  const y = anchorPosition.y + (asset.offsetY || 0);
  
  return {
    x,
    y,
    width,
    height,
    rotation: finalRotation,
    scale: finalScale,
    opacity: asset.opacity || 1.0,
    blendMode: asset.blendMode || 'normal',
    zIndex: asset.zIndex || 0
  };
}

/**
 * Get pixel position for a specific anchor point
 */
function getAnchorPointPosition(
  anchorPoint: AnchorPoint,
  landmarks: BodyLandmarks,
  videoWidth: number,
  videoHeight: number
): { x: number; y: number } {
  let landmark: LandmarkPosition;
  
  switch (anchorPoint) {
    case 'face':
      landmark = landmarks.face;
      break;
    case 'nose':
      landmark = landmarks.nose;
      break;
    case 'leftShoulder':
      landmark = landmarks.leftShoulder;
      break;
    case 'rightShoulder':
      landmark = landmarks.rightShoulder;
      break;
    case 'shoulders':
      landmark = landmarks.shoulders;
      break;
    case 'leftHip':
      landmark = landmarks.leftHip;
      break;
    case 'rightHip':
      landmark = landmarks.rightHip;
      break;
    case 'hips':
      landmark = landmarks.hips;
      break;
    case 'torso':
      landmark = landmarks.torso;
      break;
    case 'fullBody':
      landmark = landmarks.torso; // Use torso as center
      break;
    case 'background':
      return { x: 0, y: 0 }; // Top-left corner
    default:
      landmark = landmarks.face;
  }
  
  return {
    x: landmark.x * videoWidth,
    y: landmark.y * videoHeight
  };
}

/**
 * Calculate body scale based on shoulder width
 * This helps overlays scale naturally with distance from camera
 */
function calculateBodyScale(
  landmarks: BodyLandmarks,
  videoWidth: number,
  _videoHeight: number
): number {
  const shoulderWidth = Math.abs(
    landmarks.leftShoulder.x - landmarks.rightShoulder.x
  ) * videoWidth;
  
  // Reference shoulder width: ~150px for typical person at normal distance
  const referenceWidth = 150;
  const scale = shoulderWidth / referenceWidth;
  
  // Clamp scale to reasonable range
  return Math.max(0.5, Math.min(2.0, scale));
}

/**
 * Calculate shoulder rotation angle
 * Returns angle in degrees (positive = tilted right, negative = tilted left)
 */
function calculateShoulderRotation(landmarks: BodyLandmarks): number {
  const leftShoulder = landmarks.leftShoulder;
  const rightShoulder = landmarks.rightShoulder;
  
  const deltaY = rightShoulder.y - leftShoulder.y;
  const deltaX = rightShoulder.x - leftShoulder.x;
  
  // Calculate angle in radians, then convert to degrees
  const angleRad = Math.atan2(deltaY, deltaX);
  const angleDeg = (angleRad * 180) / Math.PI;
  
  // Clamp to reasonable rotation range
  return Math.max(-30, Math.min(30, angleDeg));
}

// ============================================
// CANVAS RENDERING
// ============================================

/**
 * Render overlay to canvas with calculated transform
 */
export function renderOverlay(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  transform: OverlayTransform
): void {
  ctx.save();
  
  // Set blend mode and opacity
  ctx.globalCompositeOperation = transform.blendMode as GlobalCompositeOperation;
  ctx.globalAlpha = transform.opacity;
  
  // Translate to center of overlay
  ctx.translate(transform.x, transform.y);
  
  // Rotate around center
  ctx.rotate((transform.rotation * Math.PI) / 180);
  
  // Draw image centered at transformed position
  ctx.drawImage(
    image,
    -transform.width / 2,
    -transform.height / 2,
    transform.width,
    transform.height
  );
  
  ctx.restore();
}

/**
 * Debug: Draw skeleton overlay on canvas
 */
export function drawSkeleton(
  ctx: CanvasRenderingContext2D,
  landmarks: BodyLandmarks,
  videoWidth: number,
  videoHeight: number
): void {
  ctx.save();
  ctx.strokeStyle = '#00FF00';
  ctx.lineWidth = 2;
  ctx.fillStyle = '#FF0000';
  
  // Draw connections
  const connections = [
    ['leftShoulder', 'rightShoulder'],
    ['leftShoulder', 'leftElbow'],
    ['rightShoulder', 'rightElbow'],
    ['leftShoulder', 'leftHip'],
    ['rightShoulder', 'rightHip'],
    ['leftHip', 'rightHip']
  ];
  
  connections.forEach(([start, end]) => {
    const startLandmark = landmarks[start as keyof BodyLandmarks] as LandmarkPosition;
    const endLandmark = landmarks[end as keyof BodyLandmarks] as LandmarkPosition;
    
    ctx.beginPath();
    ctx.moveTo(startLandmark.x * videoWidth, startLandmark.y * videoHeight);
    ctx.lineTo(endLandmark.x * videoWidth, endLandmark.y * videoHeight);
    ctx.stroke();
  });
  
  // Draw landmarks as circles
  Object.entries(landmarks).forEach(([_key, landmark]) => {
    if (typeof landmark === 'object' && 'x' in landmark) {
      ctx.beginPath();
      ctx.arc(
        landmark.x * videoWidth,
        landmark.y * videoHeight,
        5,
        0,
        2 * Math.PI
      );
      ctx.fill();
    }
  });
  
  ctx.restore();
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Check if pose detection is supported in current browser
 */
export function isPoseDetectionSupported(): boolean {
  return typeof window !== 'undefined' && 'GPU' in navigator;
}

/**
 * Cleanup: Dispose of pose landmarker
 */
export function disposePoseDetection(): void {
  if (poseLandmarker) {
    poseLandmarker.close();
    poseLandmarker = null;
    console.log('[PoseDetection] Disposed');
  }
}

/**
 * Get performance metrics
 */
export function getPoseDetectionMetrics() {
  return {
    isInitialized: !!poseLandmarker,
    isSupported: isPoseDetectionSupported()
  };
}
