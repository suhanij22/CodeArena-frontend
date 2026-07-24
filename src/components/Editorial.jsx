import { useRef, useState, useEffect } from "react";
import { Play, Pause,VideoOff } from "lucide-react";

const Editorial = ({ secureUrl, thumbnailUrl, duration }) => {
    const videoRef = useRef(null);

    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [videoDuration, setVideoDuration] = useState(duration || 0);
    
        if (!secureUrl) {
        return (
        <div className="w-full max-w-3xl mx-auto bg-zinc-900 border border-zinc-800 rounded-xl p-12 text-center flex flex-col items-center justify-center my-4 shadow-lg">
            <div className="bg-zinc-800 p-4 rounded-full mb-3 text-zinc-400">
            <VideoOff size={32} />
            </div>
            <h3 className="text-white font-semibold text-lg">
            No editorial present here
            </h3>
            <p className="text-zinc-400 text-sm mt-1">
            A video solution has not been uploaded for this problem yet.
            </p>
        </div>
        );
    }

    const togglePlay = () => {
        if (!videoRef.current) return;

        if (isPlaying) {
            videoRef.current.pause();
        } else {
            videoRef.current.play();
        }

        setIsPlaying(!isPlaying);
    };

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const updateTime = () => {
            setCurrentTime(video.currentTime);
        };

        const loaded = () => {
            setVideoDuration(video.duration);
        };

        const ended = () => {
            setIsPlaying(false);
        };

        video.addEventListener("timeupdate", updateTime);
        video.addEventListener("loadedmetadata", loaded);
        video.addEventListener("ended", ended);

        return () => {
            video.removeEventListener("timeupdate", updateTime);
            video.removeEventListener("loadedmetadata", loaded);
            video.removeEventListener("ended", ended);
        };
    }, []);

    const handleSeek = (e) => {
        const time = Number(e.target.value);
        videoRef.current.currentTime = time;
        setCurrentTime(time);
    };

    const formatTime = (time) => {
        const mins = Math.floor(time / 60);
        const secs = Math.floor(time % 60);

        return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
    };

    return (
        <div className="w-full max-w-3xl mx-auto bg-zinc-900 rounded-xl overflow-hidden shadow-lg">
            <video
                ref={videoRef}
                src={secureUrl}
                poster={thumbnailUrl}
                className="w-full"
            />

            <div className="flex items-center gap-4 p-4">
                <button
                    onClick={togglePlay}
                    className="bg-blue-600 hover:bg-blue-700 p-3 rounded-full"
                >
                    {isPlaying ? (
                        <Pause size={20} />
                    ) : (
                        <Play size={20} />
                    )}
                </button>

                <span className="text-white text-sm w-14">
                    {formatTime(currentTime)}
                </span>

                <input
                    type="range"
                    min={0}
                    max={videoDuration || 0}
                    value={currentTime}
                    onChange={handleSeek}
                    className="flex-1 cursor-pointer"
                />

                <span className="text-white text-sm w-14 text-right">
                    {formatTime(videoDuration)}
                </span>
            </div>
        </div>
    );
};

export default Editorial;