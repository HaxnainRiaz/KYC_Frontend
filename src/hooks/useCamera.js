import { useState, useEffect, useCallback, useRef } from "react";

export function useCamera() {
  const [stream, setStream] = useState(null);
  const [permissionState, setPermissionState] = useState("prompt"); // prompt | granted | denied | error
  const [error, setError] = useState(null);
  const videoRef = useRef(null);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, [stream]);

  const startCamera = useCallback(async () => {
    setError(null);
    setPermissionState("prompt");
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Camera API not supported by this browser.");
      }

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "user"
        },
        audio: false // audio optional
      });

      setStream(mediaStream);
      setPermissionState("granted");

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.play().catch((err) => {
          console.warn("Autoplay was prevented:", err);
        });
      }
      return mediaStream;
    } catch (err) {
      console.error("Camera access error:", err);
      let status = "error";
      let msg = "Could not access camera.";
      
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        status = "denied";
        msg = "Camera permission denied. Please allow camera access in browser settings.";
      } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
        status = "error";
        msg = "No webcam detected on your device. Please plug in a camera.";
      } else {
        msg = err.message;
      }
      
      setPermissionState(status);
      setError(msg);
      throw err;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  return {
    stream,
    permissionState,
    error,
    videoRef,
    startCamera,
    stopCamera
  };
}
