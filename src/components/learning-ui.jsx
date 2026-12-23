import { useEffect, useRef, useState } from 'react';
import { App, Button } from 'antd';
import { AudioOutlined, DownloadOutlined, PauseOutlined, SoundOutlined } from '@ant-design/icons';
import { canSpeak, speak, stopSpeaking } from '../speech.js';
import { useStore } from '../store.js';

export function MicrophoneArt() {
  return <svg viewBox="0 0 280 300" className="microphone-art" fill="none" aria-hidden="true"><defs><linearGradient id="mic-body" x1="105" y1="62" x2="186" y2="190" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" /><stop offset="1" stopColor="#e2ebe6" /></linearGradient><linearGradient id="mic-foot" x1="116" y1="220" x2="164" y2="258" gradientUnits="userSpaceOnUse"><stop stopColor="#529988" /><stop offset="1" stopColor="#2e6c5e" /></linearGradient><filter id="mic-shadow"><feDropShadow dx="0" dy="12" stdDeviation="11" floodColor="#406a59" floodOpacity=".15" /></filter></defs><circle cx="141" cy="146" r="111" fill="#dcece2" fillOpacity=".7" /><circle cx="141" cy="146" r="88" stroke="#fff" strokeOpacity=".7" /><circle cx="141" cy="146" r="126" stroke="#cadfd0" strokeDasharray="3 7" /><ellipse cx="143" cy="268" rx="68" ry="10" fill="#aac4b6" fillOpacity=".22" /><g filter="url(#mic-shadow)" transform="rotate(12 140 150)"><rect x="106" y="54" width="72" height="130" rx="36" fill="url(#mic-body)" /><rect x="115" y="62" width="54" height="111" rx="27" fill="#f9fcfa" /><path d="M88 134v15a54 54 0 0 0 108 0v-15" stroke="#4d8f7c" strokeWidth="10" strokeLinecap="round" /><path d="M142 203v36" stroke="#397d69" strokeWidth="10" strokeLinecap="round" /><rect x="105" y="239" width="75" height="14" rx="7" fill="url(#mic-foot)" />{[85, 98, 111, 124].map((y) => <path key={y} d={`M130 ${y}h24`} stroke="#98b6a9" strokeWidth="4" strokeLinecap="round" />)}<circle cx="142" cy="151" r="5" fill="#77aa95" /></g><path d="M50 147v12m-10-19v26m-10-21v17M230 111v14m10-22v31m10-23v15" stroke="#87b49e" strokeWidth="4" strokeLinecap="round" /><circle cx="211" cy="230" r="8" fill="#f2d8a7" /><circle cx="63" cy="66" r="5" fill="#b7ccbc" /></svg>;
}

export function ListenButton({ text, label = 'Nghe mẫu', className = '', size = 'middle', onPlayed, ariaLabel }) {
  const s = useStore();
  const { message } = App.useApp();
  const [playing, setPlaying] = useState(false);
  useEffect(() => () => stopSpeaking(), []);
  const play = () => {
    if (playing) { stopSpeaking(); setPlaying(false); return; }
    setPlaying(true);
    speak(text, { rate: s.preferences.rate, onEnd: () => setPlaying(false), onError: () => message.info('Chưa phát được âm thanh. Hãy kiểm tra giọng đọc tiếng Anh trên thiết bị.') });
    onPlayed?.();
  };
  return <Button className={className} size={size} aria-label={playing ? 'Dừng nghe' : ariaLabel || label || 'Nghe câu mẫu'} disabled={!canSpeak} icon={playing ? <PauseOutlined /> : <SoundOutlined />} onClick={play}>{playing ? 'Dừng nghe' : label}</Button>;
}

export function VoiceRecorder({ onRecorded }) {
  const { message } = App.useApp();
  const [recording, setRecording] = useState(false);
  const [pending, setPending] = useState(false);
  const [clip, setClip] = useState('');
  const [seconds, setSeconds] = useState(0);
  const recorder = useRef(null);
  const stream = useRef(null);
  const clipRef = useRef('');
  const mounted = useRef(true);
  const capable = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; if (recorder.current?.state === 'recording') recorder.current.stop(); stream.current?.getTracks().forEach((track) => track.stop()); URL.revokeObjectURL(clipRef.current); }; }, []);
  useEffect(() => {
    if (!recording) return;
    const timer = setInterval(() => setSeconds((v) => v + 1), 1000);
    return () => clearInterval(timer);
  }, [recording]);
  useEffect(() => { if (recording && seconds >= 120) stop(); }, [seconds, recording]);
  const stop = () => { if (recorder.current?.state === 'recording') recorder.current.stop(); stream.current?.getTracks().forEach((track) => track.stop()); setRecording(false); };
  const start = async () => {
    if (recording) return stop();
    stopSpeaking(); setPending(true);
    try {
      const input = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mounted.current) { input.getTracks().forEach((track) => track.stop()); return; }
      stream.current = input;
      const chunks = [];
      const media = new MediaRecorder(input);
      recorder.current = media;
      media.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data); };
      media.onstop = () => {
        input.getTracks().forEach((track) => track.stop());
        if (!mounted.current) return;
        URL.revokeObjectURL(clipRef.current);
        const blob = new Blob(chunks, { type: media.mimeType || 'audio/webm' });
        const url = URL.createObjectURL(blob); clipRef.current = url; setClip(url);
        onRecorded?.();
      };
      media.onerror = () => { stop(); message.error('Không ghi được âm thanh. Hãy thử lại.'); };
      media.start(); setSeconds(0); setRecording(true);
    } catch (error) {
      stream.current?.getTracks().forEach((track) => track.stop());
      message.info(error.name === 'NotAllowedError' ? 'Bạn chưa cho phép micro. Bạn vẫn có thể nói to để luyện, hoặc cấp quyền trong trình duyệt.' : 'Chưa kết nối được micro. Kiểm tra thiết bị rồi thử lại.');
    } finally { if (mounted.current) setPending(false); }
  };
  return <div className="recorder"><Button disabled={!capable} loading={pending} danger={recording} icon={recording ? <span className="record-dot" /> : <AudioOutlined />} onClick={start}>{recording ? `Dừng ghi · ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}` : clip ? 'Thu lại câu này' : 'Thu âm để nghe lại'}</Button>{!capable && <span className="recorder-note">Trình duyệt này chưa hỗ trợ thu âm. Bạn vẫn có thể nói to theo mẫu.</span>}{clip && <div className="recording-result"><audio controls src={clip} aria-label="Bản thu của bạn" /><a href={clip} download={`luyen-noi-${Date.now()}.${recorder.current?.mimeType?.includes('mp4') ? 'm4a' : 'webm'}`} aria-label="Tải bản thu âm"><DownloadOutlined /></a><span>Bản thu tạm thời · tải về nếu muốn giữ</span></div>}</div>;
}
