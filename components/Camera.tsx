"use client";

import { useState, useRef, useEffect, useCallback } from 'react';
import { X, Camera as CameraIcon, Video, RotateCcw, Check, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CAMERA_FILTERS, CameraFilter, getDefaultFilter, INDIA_CULTURAL_FILTERS, type CulturalFilter } from '@/lib/config/filters';
import { getCulturalFiltersByCategory } from '@/lib/config/filters/india';
import { initializePoseDetection, disposePoseDetection } from '@/lib/utils/poseDetection';
import { CulturalFilterRenderer } from '@/lib/utils/filterRenderer';

interface CameraProps {
  isOpen: boolean;
  onClose: () => void;
}

type CaptureMode = 'photo' | 'video';
type CameraState = 'permission-request' | 'permission-denied' | 'loading' | 'active' | 'preview';
type FilterCategory = 'standard' | 'india';
type IndiaSubCategory = 'all' | 'regional' | 'festival' | 'identity';

export default function Camera({ isOpen, onClose }: CameraProps) {
  // State management
  const [cameraState, setCameraState] = useState<CameraState>('permission-request');
  const [captureMode, setCaptureMode] = useState<CaptureMode>('photo');
  const [activeFilter, setActiveFilter] = useState<CameraFilter | CulturalFilter>(getDefaultFilter());
  const [filterCategory, setFilterCategory] = useState<FilterCategory>('standard');
  const [indiaSubCategory, setIndiaSubCategory] = useState<IndiaSubCategory>('all');
  const [favoriteFilters, setFavoriteFilters] = useState<Set<string>>(new Set());
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [capturedMedia, setCapturedMedia] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [destination, setDestination] = useState<'feed' | 'reel' | 'orbit'>('feed');
  const [cameraReady, setCameraReady] = useState(false);
  const [renderer, setRenderer] = useState<CulturalFilterRenderer | null>(null);
  const [renderingInitialized, setRenderingInitialized] = useState(false);
  const [assetLoadError, setAssetLoadError] = useState<string | null>(null);
  
  // Refs
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Request camera permission and start stream
  const requestCameraPermission = useCallback(async () => {
    try {
      setCameraState('loading');
      setCameraReady(false);
      
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: captureMode === 'video'
      });
      
      console.log('Stream obtained:', stream);
      console.log('Video tracks:', stream.getVideoTracks());
      
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        console.log('Video srcObject set');
        
        // Wait for video to be ready before playing
        videoRef.current.onloadedmetadata = async () => {
          console.log('Video metadata loaded');
          try {
            await videoRef.current?.play();
            console.log('Camera stream started successfully');
            setCameraReady(true);
            setCameraState('active');
          } catch (playError) {
            console.error('Error playing video:', playError);
            setCameraState('permission-denied');
          }
        };
      }
      
      // Store permission granted in localStorage
      localStorage.setItem('halo-camera-permission', 'granted');
      
    } catch (error) {
      console.error('Camera permission error:', error);
      setCameraState('permission-denied');
      localStorage.setItem('halo-camera-permission', 'denied');
    }
  }, [facingMode, captureMode]);

  // Stop camera stream
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsRecording(false);
    setRecordingTime(0);
  }, []);

  // Toggle between front and back camera
  const toggleCamera = useCallback(async () => {
    stopCamera();
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  }, [stopCamera]);

  // Capture photo
  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;
    
    // Set canvas size to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Apply filter and draw video frame
    if (filterCategory === 'india' && overlayCanvasRef.current) {
      // For cultural filters with overlays, capture from the overlay canvas
      const filter = activeFilter as CulturalFilter;
      if (filter.requiresPoseDetection || filter.requiresSegmentation) {
        ctx.drawImage(overlayCanvasRef.current, 0, 0, canvas.width, canvas.height);
      } else {
        // Particle-only or color-only filters
        if (filter.colorGrade) {
          ctx.filter = `brightness(${filter.colorGrade.brightness}%) saturate(${filter.colorGrade.saturation}%)`;
        }
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      }
    } else if (filterCategory === 'standard') {
      ctx.filter = (activeFilter as CameraFilter).cssFilter;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    }
    
    // Convert to data URL
    const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
    setCapturedMedia(dataUrl);
    setCameraState('preview');
    stopCamera();
  }, [activeFilter, filterCategory, stopCamera]);

  // Stop video recording
  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  }, [isRecording]);

  // Start video recording
  const startRecording = useCallback(() => {
    if (!streamRef.current) return;
    
    recordedChunksRef.current = [];
    
    const mediaRecorder = new MediaRecorder(streamRef.current, {
      mimeType: 'video/webm;codecs=vp9'
    });
    
    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        recordedChunksRef.current.push(event.data);
      }
    };
    
    mediaRecorder.onstop = () => {
      const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      setCapturedMedia(url);
      setCameraState('preview');
    };
    
    mediaRecorderRef.current = mediaRecorder;
    mediaRecorder.start();
    setIsRecording(true);
    setRecordingTime(0);
    
    // Start timer
    timerRef.current = setInterval(() => {
      setRecordingTime(prev => {
        if (prev >= 60) { // Max 60 seconds
          stopRecording();
          return 60;
        }
        return prev + 1;
      });
    }, 1000);
  }, [stopRecording]);

  // Helper: Get current filter list based on category
  const getCurrentFilterList = useCallback((): (CameraFilter | CulturalFilter)[] => {
    if (filterCategory === 'india') {
      if (indiaSubCategory === 'all') {
        return INDIA_CULTURAL_FILTERS;
      }
      return getCulturalFiltersByCategory(indiaSubCategory as 'regional' | 'festival' | 'identity');
    }
    return CAMERA_FILTERS;
  }, [filterCategory, indiaSubCategory]);

  // Toggle favorite filter
  const toggleFavorite = useCallback((filterId: string) => {
    setFavoriteFilters(prev => {
      const newSet = new Set(prev);
      if (newSet.has(filterId)) {
        newSet.delete(filterId);
      } else {
        newSet.add(filterId);
      }
      // Store in localStorage
      localStorage.setItem('halo-favorite-filters', JSON.stringify(Array.from(newSet)));
      return newSet;
    });
  }, []);

  // Handle close
  const handleClose = useCallback(() => {
    stopCamera();
    setCameraState('permission-request');
    setCapturedMedia(null);
    setCaption('');
    setActiveFilter(getDefaultFilter());
    setFilterCategory('standard');
    onClose();
  }, [stopCamera, onClose]);

  // Retake photo/video
  const retake = useCallback(async () => {
    setCapturedMedia(null);
    setCameraState('active');
    await requestCameraPermission();
  }, [requestCameraPermission]);

  // Post media
  const postMedia = useCallback(() => {
    // TODO: Implement actual posting logic
    console.log('Posting to:', destination);
    console.log('Caption:', caption);
    console.log('Media:', capturedMedia);
    console.log('Filter:', activeFilter.name);
    
    // Show success message and close
    alert(`Posted to ${destination}! (Backend integration pending)`);
    handleClose();
  }, [destination, caption, capturedMedia, activeFilter, handleClose]);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const loadFavorites = () => {
      const stored = localStorage.getItem('halo-favorite-filters');
      if (stored) {
        try {
          const favs = JSON.parse(stored);
          setFavoriteFilters(new Set(favs));
        } catch (e) {
          console.error('Failed to load favorite filters:', e);
        }
      }
    };
    loadFavorites();
  }, []);

  // Initialize particles for cultural filters with animations
  useEffect(() => {
    // Particle animations are now handled by the rendering engine
    // This effect can be removed in future cleanup
  }, []);

  // Initialize renderer for cultural filters with pose detection or segmentation
  useEffect(() => {
    if (filterCategory !== 'india' || !cameraReady) {
      // Cleanup existing renderer when switching away from India filters
      if (renderer) {
        console.log('[Camera] Cleaning up renderer - switched categories');
        renderer.dispose();
        setRenderer(null);
        setRenderingInitialized(false);
        setAssetLoadError(null);
      }
      return;
    }

    const filter = activeFilter as CulturalFilter;
    
    // Only initialize renderer for filters that need pose detection or segmentation
    if (!filter.requiresPoseDetection && !filter.requiresSegmentation) {
      // Cleanup renderer for particle-only or color-only filters
      if (renderer) {
        console.log('[Camera] Cleaning up renderer - filter doesn\'t need pose/segmentation');
        renderer.dispose();
        setRenderer(null);
        setRenderingInitialized(false);
      }
      return;
    }

    // Initialize rendering engine
    const setupRenderer = async () => {
      try {
        console.log('[Camera] Initializing renderer for filter:', filter.name);
        setAssetLoadError(null);
        setRenderingInitialized(false);

        // Initialize pose detection if required
        if (filter.requiresPoseDetection) {
          console.log('[Camera] Initializing pose detection...');
          const poseInitialized = await initializePoseDetection();
          if (!poseInitialized) {
            throw new Error('Failed to initialize pose detection');
          }
          console.log('[Camera] Pose detection initialized');
        }

        // Create renderer
        if (!videoRef.current || !overlayCanvasRef.current) {
          console.error('[Camera] Missing video or canvas refs');
          return;
        }

        const newRenderer = new CulturalFilterRenderer({
          enablePoseDetection: filter.requiresPoseDetection,
          enableParticles: filter.animationConfig?.enabled || false,
          targetFPS: 30,
          debugMode: process.env.NODE_ENV === 'development'
        });

        console.log('[Camera] Initializing renderer with filter:', filter.id);
        await newRenderer.initialize(filter, videoRef.current, overlayCanvasRef.current);
        
        // Start rendering
        newRenderer.start();
        console.log('[Camera] Renderer started successfully');
        
        setRenderer(newRenderer);
        setRenderingInitialized(true);

      } catch (error) {
        console.error('[Camera] Failed to initialize renderer:', error);
        setAssetLoadError(
          error instanceof Error 
            ? error.message 
            : 'Failed to load filter assets. Using fallback preview.'
        );
        setRenderingInitialized(false);
        
        // Cleanup on error
        if (renderer) {
          renderer.dispose();
          setRenderer(null);
        }
      }
    };

    setupRenderer();

    // Cleanup on unmount or filter change
    return () => {
      if (renderer) {
        console.log('[Camera] Cleaning up renderer');
        renderer.dispose();
      }
    };
  }, [filterCategory, activeFilter, cameraReady]); // eslint-disable-line react-hooks/exhaustive-deps

  // Update renderer when filter changes (hot reload)
  useEffect(() => {
    if (!renderer || filterCategory !== 'india' || !cameraReady) return;

    const filter = activeFilter as CulturalFilter;
    if (!filter.requiresPoseDetection && !filter.requiresSegmentation) return;

    const updateRenderer = async () => {
      try {
        console.log('[Camera] Updating renderer with new filter:', filter.name);
        await renderer.updateFilter(filter);
      } catch (error) {
        console.error('[Camera] Failed to update renderer:', error);
      }
    };

    updateRenderer();
  }, [activeFilter, renderer, filterCategory, cameraReady]);

  // Initialize camera when opened
  useEffect(() => {
    if (isOpen && cameraState === 'permission-request') {
      const permission = localStorage.getItem('halo-camera-permission');
      if (permission === 'granted') {
        requestCameraPermission();
      }
    }
  }, [isOpen, cameraState, requestCameraPermission]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      console.log('[Camera] Component unmounting - cleaning up');
      stopCamera();
      if (renderer) {
        renderer.dispose();
      }
      disposePoseDetection();
    };
  }, [stopCamera, renderer]);

  // Re-request permission when facing mode changes
  useEffect(() => {
    if (cameraState === 'active') {
      requestCameraPermission();
    }
  }, [facingMode, cameraState, requestCameraPermission]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black"
      >
        {/* Permission Request Screen */}
        {cameraState === 'permission-request' && (
          <div className="flex flex-col items-center justify-center h-full p-6 text-center text-white">
            <CameraIcon className="w-20 h-20 mb-6 text-orange-500" />
            <h2 className="text-2xl font-bold mb-3">Camera Access</h2>
            <p className="text-gray-400 mb-8 max-w-md">
              HALO needs camera access to capture photos and videos with filters
            </p>
            <button
              onClick={requestCameraPermission}
              className="px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full font-semibold hover:scale-105 transition-transform"
            >
              Enable Camera
            </button>
            <button
              onClick={handleClose}
              className="mt-4 px-6 py-2 text-gray-400 hover:text-white transition-colors"
            >
              Maybe Later
            </button>
          </div>
        )}

        {/* Permission Denied Screen */}
        {cameraState === 'permission-denied' && (
          <div className="flex flex-col items-center justify-center h-full p-6 text-center text-white">
            <div className="w-20 h-20 mb-6 rounded-full bg-red-500/20 flex items-center justify-center">
              <X className="w-10 h-10 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Camera Blocked</h2>
            <p className="text-gray-400 mb-4 max-w-md">
              Camera access was denied. To use this feature, please:
            </p>
            <ol className="text-left text-gray-300 mb-8 space-y-2">
              <li>1. Open your browser settings</li>
              <li>2. Find Permissions or Site Settings</li>
              <li>3. Allow camera access for this site</li>
              <li>4. Refresh and try again</li>
            </ol>
            <button
              onClick={requestCameraPermission}
              className="px-8 py-3 bg-white/10 rounded-full font-semibold hover:bg-white/20 transition-colors mb-3"
            >
              Try Again
            </button>
            <button
              onClick={handleClose}
              className="px-6 py-2 text-gray-400 hover:text-white transition-colors"
            >
              Close
            </button>
          </div>
        )}

        {/* Loading Screen */}
        {cameraState === 'loading' && (
          <div className="flex flex-col items-center justify-center h-full p-6 text-center text-white">
            <div className="w-20 h-20 mb-6 rounded-full bg-orange-500/20 flex items-center justify-center">
              <CameraIcon className="w-10 h-10 text-orange-500 animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Starting Camera...</h2>
            <p className="text-gray-400 max-w-md">
              Please wait while we initialize your camera
            </p>
          </div>
        )}

        {/* Active Camera View */}
        {(cameraState === 'active' || cameraState === 'loading') && (
          <>
            {/* Video Preview with Filter */}
            <div className={`relative w-full h-full overflow-hidden bg-black transition-opacity duration-300 ${cameraReady ? 'opacity-100' : 'opacity-0'}`}>
              {/* Base Video - Hidden when using cultural filters with overlays */}
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`absolute inset-0 w-full h-full object-cover z-0 ${
                  filterCategory === 'india' && (activeFilter as CulturalFilter).requiresPoseDetection 
                    ? 'invisible' 
                    : 'visible'
                }`}
                style={{ 
                  filter: filterCategory === 'standard' ? (activeFilter as CameraFilter).cssFilter : 'none',
                  transform: facingMode === 'user' ? 'scaleX(-1)' : 'none'
                }}
                onError={(e) => console.error('Video error:', e)}
                onPlay={() => console.log('Video playing')}
              />

              {/* Cultural Filter Overlay Canvas - Managed by rendering engine */}
              {filterCategory === 'india' && cameraReady && (
                <canvas
                  ref={overlayCanvasRef}
                  className="absolute inset-0 w-full h-full object-cover z-10 pointer-events-none"
                  style={{
                    transform: facingMode === 'user' ? 'scaleX(-1)' : 'none'
                  }}
                />
              )}

              {/* Asset Load Error Display */}
              {assetLoadError && filterCategory === 'india' && (
                <div className="absolute top-24 left-1/2 transform -translate-x-1/2 z-20 max-w-md">
                  <div className="bg-red-500/90 backdrop-blur-sm text-white px-4 py-3 rounded-lg shadow-lg text-sm">
                    <div className="font-semibold mb-1">⚠️ Filter Assets Not Available</div>
                    <div className="text-xs opacity-90">{assetLoadError}</div>
                    <div className="text-xs opacity-75 mt-2">
                      Showing preview only. Overlay images need to be created.
                    </div>
                  </div>
                </div>
              )}

              {/* Rendering Status Indicator (for debugging) */}
              {process.env.NODE_ENV === 'development' && filterCategory === 'india' && cameraReady && (
                <div className="absolute top-20 right-4 z-20 bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-xs">
                  <div>Renderer: {renderingInitialized ? '✅ Active' : '⏳ Loading...'}</div>
                  {(activeFilter as CulturalFilter).requiresPoseDetection && (
                    <div>Pose Detection: {renderingInitialized ? '✅' : '⏳'}</div>
                  )}
                  {(activeFilter as CulturalFilter).requiresSegmentation && (
                    <div>Segmentation: {renderingInitialized ? '✅' : '⏳'}</div>
                  )}
                </div>
              )}
              
              {/* Hidden canvas for capture */}
              <canvas ref={canvasRef} className="hidden" />
              
              {/* Top Controls - Only show when camera is ready */}
              {cameraReady && (
              <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/60 to-transparent z-10">
                <div className="flex items-center justify-between">
                  <button
                    onClick={handleClose}
                    className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-colors"
                  >
                    <X className="w-6 h-6 text-white" />
                  </button>
                  
                  <div className="flex items-center gap-2">
                    {/* Mode Toggle */}
                    <div className="flex bg-black/40 backdrop-blur-sm rounded-full p-1">
                      <button
                        onClick={() => setCaptureMode('photo')}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          captureMode === 'photo'
                            ? 'bg-white text-black'
                            : 'text-white'
                        }`}
                      >
                        <CameraIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setCaptureMode('video')}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          captureMode === 'video'
                            ? 'bg-white text-black'
                            : 'text-white'
                        }`}
                      >
                        <Video className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {/* Flip Camera */}
                    <button
                      onClick={toggleCamera}
                      className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-colors"
                    >
                      <RotateCcw className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>
              )}

              {/* Recording Indicator */}
              {cameraReady && isRecording && (
                <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="flex items-center gap-2 bg-red-500 px-4 py-2 rounded-full">
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                    <span className="text-white font-mono font-bold">
                      {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}
                    </span>
                  </div>
                </div>
              )}

              {/* Filter Carousel */}
              {cameraReady && (
              <div className="absolute bottom-32 left-0 right-0 z-10">
                {/* Filter Category Switcher */}
                <div className="flex justify-center mb-4 px-4">
                  <div className="flex bg-black/60 backdrop-blur-md rounded-full p-1 gap-1">
                    <button
                      onClick={() => setFilterCategory('standard')}
                      className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                        filterCategory === 'standard'
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                          : 'text-white hover:bg-white/10'
                      }`}
                    >
                      Standard
                    </button>
                    <button
                      onClick={() => setFilterCategory('india')}
                      className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                        filterCategory === 'india'
                          ? 'bg-gradient-to-r from-orange-500 via-white to-green-500 text-black shadow-lg font-bold'
                          : 'text-white hover:bg-white/10'
                      }`}
                    >
                      India Vibes 🇮🇳
                    </button>
                  </div>
                </div>

                {/* India Sub-Categories */}
                {filterCategory === 'india' && (
                  <div className="flex gap-2 px-4 mb-3 overflow-x-auto scrollbar-hide">
                    {[
                      { id: 'all', label: 'All', icon: '✨' },
                      { id: 'regional', label: 'Regional', icon: '👘' },
                      { id: 'festival', label: 'Festival', icon: '🎉' },
                      { id: 'identity', label: 'Identity', icon: '🏛️' }
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setIndiaSubCategory(cat.id as 'all' | 'regional' | 'festival' | 'identity')}
                        className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                          indiaSubCategory === cat.id
                            ? 'bg-white text-black shadow-md'
                            : 'bg-black/40 text-white backdrop-blur-sm hover:bg-black/60'
                        }`}
                      >
                        {cat.icon} {cat.label}
                      </button>
                    ))}
                  </div>
                )}

                {/* Filter List */}
                <div className="flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-hide">
                  {getCurrentFilterList().map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setActiveFilter(filter)}
                      className={`flex-shrink-0 flex flex-col items-center gap-1 transition-transform relative ${
                        activeFilter.id === filter.id ? 'scale-110' : ''
                      }`}
                    >
                      {/* Favorite Badge */}
                      {('isFavoritable' in filter && filter.isFavoritable) && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(filter.id);
                          }}
                          className="absolute -top-1 -right-1 z-20 w-6 h-6 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center hover:scale-110 transition-transform"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${
                              favoriteFilters.has(filter.id)
                                ? 'fill-red-500 text-red-500'
                                : 'text-white'
                            }`}
                          />
                        </button>
                      )}

                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-lg ${
                          activeFilter.id === filter.id
                            ? 'ring-4 ring-white'
                            : 'ring-2 ring-white/30'
                        }`}
                        style={{ background: filter.preview.gradient }}
                      >
                        {filter.preview.icon}
                      </div>
                      <span className="text-xs text-white font-medium drop-shadow-lg max-w-[80px] truncate">
                        {filter.name}
                      </span>
                      
                      {/* Cultural Note Tooltip (India filters only) */}
                      {'culturalNote' in filter && filter.culturalNote && (
                        <span className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-black/80 backdrop-blur-sm text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                          {filter.culturalNote}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
              )}

              {/* Capture Button */}
              {cameraReady && (
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
                {captureMode === 'photo' ? (
                  <button
                    onClick={capturePhoto}
                    className="w-20 h-20 rounded-full bg-white shadow-2xl hover:scale-105 transition-transform relative"
                  >
                    <div className="absolute inset-2 rounded-full bg-white" />
                  </button>
                ) : (
                  <button
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`w-20 h-20 rounded-full shadow-2xl hover:scale-105 transition-all relative ${
                      isRecording ? 'bg-red-500' : 'bg-white'
                    }`}
                  >
                    {isRecording ? (
                      <div className="absolute inset-6 rounded-sm bg-white" />
                    ) : (
                      <div className="absolute inset-2 rounded-full bg-red-500" />
                    )}
                  </button>
                )}
              </div>
              )}
            </div>
          </>
        )}

        {/* Preview Screen */}
        {cameraState === 'preview' && capturedMedia && (
          <div className="relative w-full h-full bg-black">
            {/* Media Preview */}
            <div className="relative w-full h-[60%]">
              {captureMode === 'photo' ? (
                <img
                  src={capturedMedia}
                  alt="Captured"
                  className="w-full h-full object-contain"
                />
              ) : (
                <video
                  src={capturedMedia}
                  controls
                  autoPlay
                  loop
                  className="w-full h-full object-contain"
                />
              )}
            </div>

            {/* Edit Controls */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/95 to-transparent p-6 pt-12">
              {/* Caption Input */}
              <input
                type="text"
                placeholder="Add a caption..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full bg-white/10 text-white placeholder-gray-400 px-4 py-3 rounded-full mb-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />

              {/* Destination Selector */}
              <div className="flex gap-2 mb-6">
                {(['feed', 'reel', 'orbit'] as const).map((dest) => (
                  <button
                    key={dest}
                    onClick={() => setDestination(dest)}
                    className={`flex-1 py-3 rounded-full font-medium capitalize transition-all ${
                      destination === dest
                        ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {dest}
                  </button>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={retake}
                  className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-full font-semibold text-white transition-colors"
                >
                  Retake
                </button>
                <button
                  onClick={postMedia}
                  className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full font-semibold text-white hover:scale-105 transition-transform flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  Post
                </button>
              </div>
            </div>

            {/* Filter Change Option */}
            <div className="absolute top-4 right-4">
              <button
                onClick={() => {
                  setCameraState('active');
                  requestCameraPermission();
                }}
                className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium hover:bg-white/20 transition-colors"
              >
                Change Filter
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
