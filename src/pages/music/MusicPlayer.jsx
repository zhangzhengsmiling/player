import React, { useState, useRef, useEffect } from 'react';
import { PlayIcon, PauseIcon, BackwardIcon, ForwardIcon, SpeakerWaveIcon } from '@heroicons/react/24/solid';

  const playlist = [
    {
      title: '三个心愿',
      artist: 'F.I.R',
      url: '/music/三个心愿.flac'
    },
    {
      title: '刺鸟',
      artist: 'F.I.R',
      url: '/music/刺鸟.flac'
    },
    {
      title: '他不爱我',
      artist: '莫文蔚',
      url: '/music/他不爱我.mp3'
    }
  ];

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = (metadata) => {
      setDuration(audio.duration);
    };
    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
    };
  }, []);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const playNext = () => {
    setCurrentTrack((prev) => (prev + 1) % playlist.length);
  };

  const playPrevious = () => {
    setCurrentTrack((prev) => (prev - 1 + playlist.length) % playlist.length);
  };

  const handleVolumeChange = (e) => {
    const value = parseFloat(e.target.value);
    setVolume(value);
    if (audioRef.current) {
      audioRef.current.volume = value;
    }
  };

  const handleProgressChange = (e) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    audioRef.current.currentTime = time;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex items-center justify-center">
      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl">
        <div className="flex flex-col items-center space-y-8">
          {/* Album Art */}
          <div className={`w-64 h-64 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 shadow-xl flex items-center justify-center ${isPlaying ? 'animate-spin-slow' : ''}`}>
            <div className="w-60 h-60 rounded-full bg-gray-900 flex items-center justify-center">
              <div className={`text-4xl text-white transition-transform ${isPlaying ? 'scale-110' : 'scale-100'}`}>♪</div>
            </div>
          </div>

          {/* Track Info */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white">{playlist[currentTrack].title}</h2>
            <p className="text-gray-400">{playlist[currentTrack].artist}</p>
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-xl space-y-2">
            <input
              type="range"
              min="0"
              max={duration || 100}
              value={currentTime}
              onChange={handleProgressChange}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-sm text-gray-400">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-8">
            <button
              onClick={playPrevious}
              className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-all transform active:scale-95 hover:scale-105"
            >
              <BackwardIcon className="w-6 h-6 text-white" />
            </button>

            <button
              onClick={togglePlay}
              className="p-6 rounded-full bg-white hover:bg-gray-100 transition-all transform active:scale-95 hover:scale-105 shadow-lg"
            >
              {isPlaying ? (
                <PauseIcon className="w-8 h-8 text-gray-900" />
              ) : (
                <PlayIcon className="w-8 h-8 text-gray-900" />
              )}
            </button>

            <button
              onClick={playNext}
              className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-all transform active:scale-95 hover:scale-105"
            >
              <ForwardIcon className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center space-x-4 w-full max-w-xs">
            <SpeakerWaveIcon className="w-6 h-6 text-white" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <audio
            ref={audioRef}
            src={playlist[currentTrack].url}
            onEnded={() => {
              playNext();
              setTimeout(() => audioRef.current.play(), 1000)
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;