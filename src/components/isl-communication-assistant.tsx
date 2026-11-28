"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Language, HomeCopy } from "@/lib/translations";

type AssistantCopy = HomeCopy["signLanguage"];
type SpeechAlternative = { transcript: string };
type SpeechResult = ArrayLike<SpeechAlternative> & { isFinal: boolean };
type SpeechResultList = ArrayLike<SpeechResult>;
type SpeechResultEvent = { resultIndex: number; results: SpeechResultList };

interface BrowserSpeechRecognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechResultEvent) => void) | null;
  onerror: ((event: Event) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
}

type SpeechRecognitionConstructor = new () => BrowserSpeechRecognition;
type SpeechWindow = Window & {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
};

function getCameraError(error: unknown, copy: AssistantCopy["camera"]) {
  const name =
    error instanceof DOMException
      ? error.name
      : error instanceof Error
        ? error.name
        : "";

  if (name === "NotAllowedError" || name === "PermissionDeniedError") {
    return copy.permissionDenied;
  }
  if (name === "NotFoundError" || name === "DevicesNotFoundError") {
    return copy.noCamera;
  }
  if (name === "NotReadableError" || name === "TrackStartError") {
    return copy.cameraBusy;
  }
  if (name === "OverconstrainedError") {
    return copy.selectedCameraUnavailable;
  }
  return copy.genericError;
}

export default function IslCommunicationAssistant({
  copy,
  language,
}: {
  copy: AssistantCopy;
  language: Language;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const speechRecognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const isMountedRef = useRef(true);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraDevices, setCameraDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState("");
  const [isStartingCamera, setIsStartingCamera] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [message, setMessage] = useState("");
  const [sendStatus, setSendStatus] = useState("");
  const [voiceError, setVoiceError] = useState("");
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.srcObject = stream;
    if (stream) {
      void video.play().catch(() => {
        if (isMountedRef.current) {
          setCameraError(copy.camera.previewError);
        }
      });
    }
  }, [copy.camera.previewError, stream]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      const recognition = speechRecognitionRef.current;
      if (recognition) {
        recognition.onresult = null;
        recognition.onerror = null;
        recognition.onend = null;
        recognition.stop();
      }
    };
  }, []);

  async function startCamera(deviceId?: string) {
    setCameraError("");

    if (!window.isSecureContext) {
      setCameraError(copy.camera.insecure);
      return;
    }

    const mediaDevices = navigator.mediaDevices;
    if (!mediaDevices?.getUserMedia) {
      setCameraError(copy.camera.unavailable);
      return;
    }

    setIsStartingCamera(true);
    try {
      const nextStream = await mediaDevices.getUserMedia({
        audio: false,
        video: deviceId
          ? { deviceId: { exact: deviceId } }
          : { facingMode: { ideal: "user" } },
      });

      if (!isMountedRef.current) {
        nextStream.getTracks().forEach((track) => track.stop());
        return;
      }

      const previousStream = streamRef.current;
      streamRef.current = nextStream;
      setStream(nextStream);
      previousStream?.getTracks().forEach((track) => track.stop());

      const activeDeviceId =
        nextStream.getVideoTracks()[0]?.getSettings().deviceId ?? deviceId ?? "";
      setSelectedDeviceId(activeDeviceId);

      try {
        const devices = await mediaDevices.enumerateDevices();
        if (isMountedRef.current) {
          setCameraDevices(devices.filter((item) => item.kind === "videoinput"));
        }
      } catch {
        if (isMountedRef.current) setCameraError(copy.camera.devicesError);
      }
    } catch (error) {
      if (isMountedRef.current) {
        setCameraError(getCameraError(error, copy.camera));
      }
    } finally {
      if (isMountedRef.current) setIsStartingCamera(false);
    }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setStream(null);
    setCameraDevices([]);
    setSelectedDeviceId("");
    setCameraError("");
  }

  function startVoiceInput() {
    const speechWindow = window as SpeechWindow;
    const Recognition =
      speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;

    setVoiceError("");
    if (!Recognition) {
      setVoiceError(copy.composer.voiceUnavailable);
      return;
    }

    const recognition = new Recognition();
    recognition.lang = language === "ta" ? "ta-IN" : "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript: string[] = [];
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        if (result.isFinal) transcript.push(result[0]?.transcript ?? "");
      }
      const spokenText = transcript.join(" ").trim();
      if (spokenText) {
        setMessage((current) =>
          [current.trim(), spokenText].filter(Boolean).join(" "),
        );
        setSendStatus("");
      }
    };
    recognition.onerror = () => {
      setVoiceError(copy.composer.voiceError);
      setIsListening(false);
      speechRecognitionRef.current = null;
    };
    recognition.onend = () => {
      setIsListening(false);
      speechRecognitionRef.current = null;
    };
    speechRecognitionRef.current = recognition;

    try {
      recognition.start();
      setIsListening(true);
    } catch {
      speechRecognitionRef.current = null;
      setIsListening(false);
      setVoiceError(copy.composer.voiceError);
    }
  }

  function stopVoiceInput() {
    speechRecognitionRef.current?.stop();
    speechRecognitionRef.current = null;
    setIsListening(false);
  }

  function handleSendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (message.trim()) setSendStatus(copy.composer.notSent);
  }

  return (
    <section
      aria-labelledby="sign-language-title"
      className="section sign-language-section"
      id="sign-language"
    >
      <div className="page-container">
        <div className="sign-language-heading">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="sign-language-title">{copy.title}</h2>
          <p className="section-description">{copy.description}</p>
        </div>

        <aside className="isl-privacy-note" role="note">
          <span aria-hidden="true" className="isl-resource-mark">
            ISL
          </span>
          <div>
            <h3>{copy.privacy.title}</h3>
            <p>{copy.privacy.description}</p>
          </div>
        </aside>

        <div className="isl-assistant-grid">
          <div className="isl-assistant-column">
            <section aria-labelledby="isl-camera-title" className="isl-panel">
              <div className="isl-panel-heading">
                <h3 id="isl-camera-title">{copy.camera.previewLabel}</h3>
                <span className={stream ? "isl-status is-active" : "isl-status"}>
                  {stream
                    ? copy.camera.activeLabel
                    : copy.camera.inactiveLabel}
                </span>
              </div>

              <div className="isl-camera-frame">
                <video
                  aria-label={copy.camera.previewLabel}
                  autoPlay
                  className={stream ? "isl-camera-video is-visible" : "isl-camera-video"}
                  muted
                  playsInline
                  ref={videoRef}
                />
                {!stream ? (
                  <p className="isl-camera-placeholder">{copy.camera.inactive}</p>
                ) : null}
              </div>

              <div className="isl-camera-controls">
                {stream ? (
                  <button
                    className="button button-outline isl-control-button"
                    disabled={isStartingCamera}
                    onClick={stopCamera}
                    type="button"
                  >
                    {copy.camera.stop}
                  </button>
                ) : (
                  <button
                    className="button button-yellow isl-control-button"
                    disabled={isStartingCamera}
                    onClick={() => void startCamera()}
                    type="button"
                  >
                    {isStartingCamera ? copy.camera.starting : copy.camera.start}
                  </button>
                )}

                {stream && cameraDevices.length > 1 ? (
                  <label className="isl-device-picker">
                    <span>{copy.camera.switchLabel}</span>
                    <select
                      disabled={isStartingCamera}
                      onChange={(event) => {
                        const deviceId = event.currentTarget.value;
                        void startCamera(deviceId);
                      }}
                      value={selectedDeviceId}
                    >
                      {cameraDevices.map((device, index) => (
                        <option key={device.deviceId} value={device.deviceId}>
                          {device.label || `${copy.camera.fallbackName} ${index + 1}`}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}
              </div>

              {cameraError ? (
                <p className="isl-feedback is-error" role="alert">
                  {cameraError}
                </p>
              ) : null}
              {stream && cameraDevices.length < 2 && !cameraError ? (
                <p className="isl-helper-text">{copy.camera.noOtherCameras}</p>
              ) : null}
            </section>

            <section
              aria-labelledby="isl-recognised-title"
              className="isl-panel isl-recognition-panel"
            >
              <div className="isl-panel-heading">
                <h3 id="isl-recognised-title">{copy.recognition.title}</h3>
                <span className="isl-status">{copy.recognition.unavailable}</span>
              </div>
              <p>{copy.recognition.description}</p>
              <div aria-live="polite" className="isl-empty-output">
                {copy.recognition.empty}
              </div>
            </section>
          </div>

          <div className="isl-assistant-column">
            <section aria-labelledby="isl-message-title" className="isl-panel">
              <h3 id="isl-message-title">{copy.composer.title}</h3>
              <form onSubmit={handleSendMessage}>
                <label className="isl-field-label" htmlFor="isl-message">
                  {copy.composer.label}
                </label>
                <textarea
                  id="isl-message"
                  maxLength={1000}
                  onChange={(event) => {
                    setMessage(event.currentTarget.value);
                    setSendStatus("");
                  }}
                  placeholder={copy.composer.placeholder}
                  rows={4}
                  value={message}
                />
                <div className="isl-message-actions">
                  <button
                    aria-pressed={isListening}
                    className="button button-outline isl-control-button"
                    onClick={isListening ? stopVoiceInput : startVoiceInput}
                    type="button"
                  >
                    {isListening
                      ? copy.composer.voiceStop
                      : copy.composer.voiceStart}
                  </button>
                  <button
                    className="button button-yellow isl-control-button"
                    disabled={!message.trim()}
                    type="submit"
                  >
                    {copy.composer.send}
                  </button>
                </div>
              </form>

              <p className="isl-helper-text">
                {isListening ? copy.composer.listening : copy.composer.voicePrivacy}
              </p>
              {voiceError ? (
                <p className="isl-feedback is-error" role="alert">
                  {voiceError}
                </p>
              ) : null}
              {sendStatus ? (
                <p className="isl-feedback" role="status">
                  {sendStatus}
                </p>
              ) : null}
            </section>

            <section
              aria-labelledby="isl-response-title"
              className="isl-panel isl-response-panel"
            >
              <div className="isl-panel-heading">
                <h3 id="isl-response-title">{copy.response.title}</h3>
                <span className="isl-status">{copy.response.noResponse}</span>
              </div>
              <div className="isl-response-modes" aria-label={copy.response.title}>
                <span>{copy.response.textMode}</span>
                <span>{copy.response.signMode}</span>
              </div>
              <p>{copy.response.textUnavailable}</p>
              <p>{copy.response.signUnavailable}</p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
