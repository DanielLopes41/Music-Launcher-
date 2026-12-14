import { useEffect, useState } from "react";
import { SpeakerHigh, SpeakerSlash } from "phosphor-react";
import { Div, VolumeSound } from "./Volume";
import Amplitude from "amplitudejs";
import { VolumeControllButton } from "./styles";

export function SoundControll() {
  const [volume, setVolume] = useState(50);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    Amplitude.setVolume(isMuted ? 0 : volume);
  }, [volume, isMuted]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseInt(e.target.value, 10);
    setVolume(newVolume);
    if (newVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const displayVolume = isMuted ? 0 : volume;

  return (
    <Div>
      <VolumeControllButton
        type="button"
        onClick={() => setIsMuted((prev) => !prev)}
        aria-label={isMuted ? "Ativar som" : "Silenciar"}
        title={isMuted ? "Ativar som" : "Silenciar"}
      >
        {isMuted || volume === 0 ? (
          <SpeakerSlash size={24} color="#94a3b8" weight="fill" />
        ) : (
          <SpeakerHigh size={24} color="#f8fafc" weight="fill" />
        )}
      </VolumeControllButton>

      <VolumeSound
        min={0}
        max={100}
        value={displayVolume}
        onChange={handleChange}
        style={{
          background: `linear-gradient(to right, #f97316 ${displayVolume}%, rgba(255,255,255,0.16) ${displayVolume}%)`,
        }}
      />
    </Div>
  );
}
