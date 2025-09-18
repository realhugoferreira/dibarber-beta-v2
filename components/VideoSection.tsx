
import React, { useState, useRef, useEffect } from 'react';
import { SoundOnIcon, SoundOffIcon, PlayIcon, PauseIcon } from './icons';

const VideoSection: React.FC = () => {
    const [player, setPlayer] = useState<any>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const [volume, setVolume] = useState(0);
    const [progress, setProgress] = useState(0);
    const [showControls, setShowControls] = useState(false);
    const [showInitialMuteButton, setShowInitialMuteButton] = useState(true);

    const playerContainerRef = useRef<HTMLDivElement>(null);
    const progressIntervalRef = useRef<number | null>(null);

    useEffect(() => {
        const loadYouTubeAPI = () => {
            if (!(window as any).YT) {
                const tag = document.createElement('script');
                tag.src = "https://www.youtube.com/iframe_api";
                document.body.appendChild(tag);
            }
        };

        const createPlayer = () => {
            if (playerContainerRef.current) {
                 // Ensure the container is empty before creating a new player
                playerContainerRef.current.innerHTML = '';
                const playerNode = document.createElement('div');
                playerContainerRef.current.appendChild(playerNode);

                const newPlayer = new (window as any).YT.Player(playerNode, {
                    videoId: 'hWq1YEe__sc',
                    width: '100%',
                    height: '100%',
                    playerVars: {
                        autoplay: 1,
                        controls: 0,
                        loop: 1,
                        playlist: 'hWq1YEe__sc',
                        showinfo: 0,
                        modestbranding: 1,
                        rel: 0,
                        mute: 1,
                    },
                    events: {
                        'onReady': onPlayerReady,
                        'onStateChange': onPlayerStateChange,
                    },
                });
                setPlayer(newPlayer);
            }
        };

        (window as any).onYouTubeIframeAPIReady = createPlayer;

        if ((window as any).YT && (window as any).YT.Player) {
            createPlayer();
        } else {
            loadYouTubeAPI();
        }

        return () => {
            if (player) {
                player.destroy();
            }
            if (progressIntervalRef.current) {
                clearInterval(progressIntervalRef.current);
            }
        };
    }, []);

    const onPlayerReady = (event: any) => {
        event.target.playVideo();
        setIsMuted(event.target.isMuted());
        setVolume(event.target.getVolume());
    };

    const onPlayerStateChange = (event: any) => {
        const state = event.data;
        setIsPlaying(state === (window as any).YT.PlayerState.PLAYING);
    };

    useEffect(() => {
        if (isPlaying && player) {
            progressIntervalRef.current = window.setInterval(() => {
                const currentTime = player.getCurrentTime();
                const duration = player.getDuration();
                if (duration > 0) {
                    setProgress((currentTime / duration) * 100);
                }
            }, 250);
        } else {
            if (progressIntervalRef.current) {
                clearInterval(progressIntervalRef.current);
            }
        }

        return () => {
            if (progressIntervalRef.current) {
                clearInterval(progressIntervalRef.current);
            }
        };
    }, [isPlaying, player]);

    const togglePlay = () => {
        if (player) {
            isPlaying ? player.pauseVideo() : player.playVideo();
        }
    };

    const toggleSoundInitial = () => {
        if (player) {
            // All actions are performed synchronously within the user-initiated event handler
            // to comply with browser autoplay policies.
            player.unMute();
            player.setVolume(50);
            player.seekTo(0);
            player.playVideo(); // This command should now be respected by the browser.

            // Update React state immediately for a responsive UI
            setIsMuted(false);
            setVolume(50);
            setShowInitialMuteButton(false);
            setShowControls(true);
        }
    };
    
    const toggleMute = () => {
        if (player) {
            if (player.isMuted()) {
                player.unMute();
                setIsMuted(false);
                setVolume(player.getVolume());
            } else {
                player.mute();
                setIsMuted(true);
                setVolume(0);
            }
        }
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = Number(e.target.value);
        setVolume(newVolume);
        if (player) {
            player.setVolume(newVolume);
            if (newVolume > 0 && player.isMuted()) {
                player.unMute();
                setIsMuted(false);
            } else if (newVolume === 0 && !player.isMuted()) {
                player.mute();
                setIsMuted(true);
            }
        }
    };

    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (player) {
            const bar = e.currentTarget;
            const clickPosition = e.clientX - bar.getBoundingClientRect().left;
            const barWidth = bar.offsetWidth;
            const seekFraction = clickPosition / barWidth;
            player.seekTo(player.getDuration() * seekFraction, true);
        }
    };

    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-6">
                <div
                    className="max-w-4xl mx-auto p-2 rounded-2xl bg-gradient-to-b from-gray-800/50 to-gray-900/50 shadow-2xl shadow-black/50 ring-1 ring-white/10"
                    onMouseEnter={() => setShowControls(true)}
                    onMouseLeave={() => setShowControls(false)}
                >
                    <div className="aspect-video rounded-xl overflow-hidden relative group">
                        <div ref={playerContainerRef} className="w-full h-full absolute inset-0"></div>
                        <div className="absolute inset-0 bg-black/10 pointer-events-none"></div>

                        {showInitialMuteButton && (
                            <div className="absolute top-4 right-4 z-20">
                                <button
                                    onClick={toggleSoundInitial}
                                    className="bg-black/70 text-white text-sm px-3 py-2 rounded-md transition hover:bg-black flex items-center space-x-2"
                                >
                                    <SoundOffIcon className="h-5 w-5" />
                                    <span>Ativar som</span>
                                </button>
                            </div>
                        )}

                        <div className={`absolute bottom-0 left-0 right-0 p-4 z-10 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300 ${showControls && !showInitialMuteButton ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                            <div className="w-full h-1.5 bg-white/20 rounded-full cursor-pointer group/progress mb-3" onClick={handleProgressClick}>
                                <div className="h-full bg-blue-500 rounded-full relative transition-all duration-100" style={{ width: `${progress}%` }}>
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3.5 h-3.5 bg-white rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity"></div>
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <button onClick={togglePlay} className="text-white">
                                        {isPlaying ? <PauseIcon className="h-6 w-6" /> : <PlayIcon className="h-6 w-6" />}
                                    </button>
                                    
                                    <div className="flex items-center group/volume">
                                        <button onClick={toggleMute} className="text-white">
                                            {volume > 0 ? <SoundOnIcon className="h-6 w-6" /> : <SoundOffIcon className="h-6 w-6" />}
                                        </button>
                                        <div className="w-0 group-hover/volume:w-24 transition-[width] duration-300 overflow-hidden ml-2">
                                            <input
                                                type="range"
                                                min="0"
                                                max="100"
                                                value={volume}
                                                onChange={handleVolumeChange}
                                                className="w-full h-1.5 bg-white/30 rounded-lg appearance-none cursor-pointer accent-blue-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VideoSection;
