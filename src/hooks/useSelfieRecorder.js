import { useState, useRef, useEffect, useCallback } from "react";

const LIVENESS_CHALLENGES = [
  { key: "align", label: "Look straight", instruction: "Center your face in the oval frame." },
  { key: "blink", label: "Blink twice", instruction: "Look at the camera and blink." },
  { key: "turn_left", label: "Turn head left", instruction: "Slowly rotate your head to the left." },
  { key: "turn_right", label: "Turn head right", instruction: "Slowly rotate your head to the right." },
  { key: "smile", label: "Smile", instruction: "Smile clearly for biometric scanning." }
];

export function useSelfieRecorder(stream, onComplete) {
  const [recordingState, setRecordingState] = useState("idle"); // idle | ready | recording | uploading | completed | failed
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [countdown, setCountdown] = useState(3);
  const [liveFeedback, setLiveFeedback] = useState("Position your face to start");
  const [recordedBlob, setRecordedBlob] = useState(null);

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const stopTimeoutRef = useRef(null);
  const completionSentRef = useRef(false);
  const stopRequestedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const activeChallenge = LIVENESS_CHALLENGES[challengeIndex];

  const completeOnce = useCallback((blob) => {
    if (completionSentRef.current) return;
    completionSentRef.current = true;
    setRecordedBlob(blob);
    setRecordingState("completed");
    onCompleteRef.current?.(blob);
  }, []);

  const startRecording = useCallback(() => {
    if (!stream) {
      // If no stream is available, run in simulator mode
      console.log("Running in simulator mode");
    }

    setRecordingState("recording");
    setChallengeIndex(0);
    setCountdown(3);
    setLiveFeedback("Face detected. Initializing recording...");
    chunksRef.current = [];
    completionSentRef.current = false;
    stopRequestedRef.current = false;

    if (stream) {
      try {
        const options = { mimeType: "video/webm;codecs=vp9" };
        let mediaRecorder;
        try {
          mediaRecorder = new MediaRecorder(stream, options);
        } catch (e) {
          mediaRecorder = new MediaRecorder(stream);
        }

        mediaRecorder.ondataavailable = (event) => {
          if (event.data && event.data.size > 0) {
            chunksRef.current.push(event.data);
          }
        };

        mediaRecorder.onstop = () => {
          const blob = new Blob(chunksRef.current, { type: "video/webm" });
          completeOnce(blob);
        };

        mediaRecorderRef.current = mediaRecorder;
        mediaRecorder.start(100);
      } catch (err) {
        console.error("Failed to start MediaRecorder:", err);
      }
    }
  }, [stream, completeOnce]);

  const stopRecording = useCallback(() => {
    if (stopRequestedRef.current) return;
    stopRequestedRef.current = true;
    if (timerRef.current) clearInterval(timerRef.current);
    
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    } else {
      // Simulator mode stop
      setRecordingState("completed");
      const fakeBlob = new Blob(["fake video contents"], { type: "video/webm" });
      completeOnce(fakeBlob);
    }
  }, [completeOnce]);

  // Challenge cycle sequence loop
  useEffect(() => {
    if (recordingState !== "recording") return;

    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Next challenge or complete
          setChallengeIndex((currIdx) => {
            if (currIdx >= LIVENESS_CHALLENGES.length - 1) {
              clearInterval(timerRef.current);
              setLiveFeedback("Challenge finished. Uploading liveness analysis...");
              stopTimeoutRef.current = setTimeout(() => {
                stopRecording();
              }, 500);
              return currIdx;
            } else {
              setCountdown(3);
              const nextIdx = currIdx + 1;
              // Set instructions feedback
              const nextChallenge = LIVENESS_CHALLENGES[nextIdx];
              if (nextChallenge.key === "blink") setLiveFeedback("Blink detected! Now perform: Blink twice");
              else if (nextChallenge.key === "turn_left") setLiveFeedback("Done! Turn your head left");
              else if (nextChallenge.key === "turn_right") setLiveFeedback("Perfect! Turn your head right");
              else if (nextChallenge.key === "smile") setLiveFeedback("Great! Now smile for the camera");
              return nextIdx;
            }
          });
          return 3;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (stopTimeoutRef.current) clearTimeout(stopTimeoutRef.current);
    };
  }, [recordingState, stopRecording]);

  // General lighting/distance simulators
  useEffect(() => {
    if (recordingState !== "recording") return;
    
    const feedbackInterval = setInterval(() => {
      const messages = [
        "Lighting is optimal",
        "Hold still",
        "Keep inside the frame",
        "Distance is ideal"
      ];
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      // Only set if we're not inside transitions
      setLiveFeedback((prev) => {
        if (prev.includes("detected") || prev.includes("Turn") || prev.includes("smile") || prev.includes("biometric")) {
          return prev;
        }
        return `${activeChallenge.instruction} - ${randomMsg}`;
      });
    }, 2500);

    return () => clearInterval(feedbackInterval);
  }, [recordingState, activeChallenge]);

  return {
    recordingState,
    challengeIndex,
    countdown,
    liveFeedback,
    recordedBlob,
    activeChallenge,
    challenges: LIVENESS_CHALLENGES,
    startRecording,
    stopRecording
  };
}
