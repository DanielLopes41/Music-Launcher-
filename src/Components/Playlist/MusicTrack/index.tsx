import { useQuery } from "@tanstack/react-query";
import { api } from "../../../lib/axios";
import { TuneRepository } from "../@TuneRepository";
import {
  IconButtons,
  Icons,
  IconsContainer,
  PlaylistContainer,
  PlaylistTitle,
  TuneContainer,
} from "./styles";
import {
  PauseCircle,
  PlayCircle,
  PlusCircle,
  ShuffleAngular,
} from "phosphor-react";
import { Music } from "../../Home/MusicLibrary";
import { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AddMusic } from "../AddMusic";
import Sortable from "sortablejs";
import Amplitude from "amplitudejs";
import { SoundControll } from "./SoundControl";
import { MusicContext } from "../../../Contexts/MusicContext";

export function MusicTrack() {
  const { data: Musics = [] } = useQuery<Music[]>({
    queryKey: ["userMusics"],
    queryFn: async () => {
      const response = await api.get("/users");
      return response.data.Music ?? [];
    },
  });

  const { setStartSong, loop, setLoop, startFirstSong, setStartFirstSong } =
    useContext(MusicContext);
  const reverseMusic = useMemo(() => Musics.slice(0).reverse(), [Musics]);
  const [isChecked, setIsChecked] = useState(false);
  const [activeMusicIndex, setActiveMusicIndex] = useState<number | null>(null);
  const startLoopRef = useRef(loop);
  const listRef = useRef<HTMLDivElement | null>(null);

  const changedMusicSymbol = useCallback(() => {
    setStartSong(false);
    setStartFirstSong(false);
  }, [setStartFirstSong, setStartSong]);

  useEffect(() => {
    startLoopRef.current = loop;
  }, [loop]);

  useEffect(() => {
    if (reverseMusic.length) {
      const amplitudePlaylist = reverseMusic.map((music) => ({
        id: music.id,
        title: music.title,
        thumbnailUrl: music.thumbnailUrl,
        url: music.cloudinaryUrl,
      }));

      Amplitude.init({
        songs: amplitudePlaylist,
        continue_next: true,
        callbacks: {
          ended: () => {
            changedMusicSymbol();
          },
          song_change: () => {
            changedMusicSymbol();
          },
          timeupdate: () => {
            const currentTime = Amplitude.getSongPlayedSeconds();
            const duration = Amplitude.getSongDuration();
            const remaining = duration - currentTime;
            if (remaining < 2 && remaining > 1.5 && startLoopRef.current) {
              Amplitude.playSongAtIndex(Amplitude.getActiveIndex());
            }
          },
        },
      });
    }
  }, [reverseMusic, changedMusicSymbol]);

  const handlePlaySongAtIndexZero = (index: number) => {
    Amplitude.playSongAtIndex(index);
    setActiveMusicIndex(index);
    setStartFirstSong(true);
  };

  const handleStartMusicWithIndex = (index: number) => {
    Amplitude.playSongAtIndex(index);
    setActiveMusicIndex(index);
  };

  const playMusicAtIndexZero = () => {
    Amplitude.play();
    setStartFirstSong(true);
  };

  const pauseMusicAtIndexZero = () => {
    Amplitude.pause();
    setStartFirstSong(false);
  };

  const playMusic = () => {
    Amplitude.play();
  };

  const pauseMusic = () => {
    Amplitude.pause();
  };

  const handleRepeat = () => {
    setLoop(true);
  };

  const handleRandomizeMusic = () => {
    if (!reverseMusic.length) return;
    const randomIndex = Math.floor(Math.random() * reverseMusic.length);
    handlePlaySongAtIndexZero(randomIndex);
  };

  useEffect(() => {
    if (listRef.current) {
      new Sortable(listRef.current, {
        animation: 150,
        ghostClass: "ghost",
      });
    }
  }, []);

  return isChecked ? (
    <AddMusic />
  ) : (
    <PlaylistContainer>
      <PlaylistTitle>
        <h1>Minha Playlist</h1>
        <span>{reverseMusic.length} faixa(s)</span>
      </PlaylistTitle>

      <IconsContainer>
        <SoundControll />
        <Icons>
          {startFirstSong ? (
            <IconButtons
              type="button"
              aria-label="Pausar reprodução"
              title="Pausar"
              onClick={() => {
                pauseMusic();
                setStartFirstSong(false);
              }}
            >
              <PauseCircle size={40} color="#f97316" weight="fill" />
            </IconButtons>
          ) : (
            <IconButtons
              type="button"
              aria-label="Reproduzir playlist"
              title="Reproduzir"
              onClick={() => {
                const activeIndex = Amplitude.getActiveIndex();
                if (activeIndex === 0) {
                  playMusic();
                } else {
                  Amplitude.playSongAtIndex(0);
                }
                setActiveMusicIndex(0);
                setStartFirstSong(true);
              }}
            >
              <PlayCircle size={40} color="#f97316" weight="fill" />
            </IconButtons>
          )}

          <IconButtons
            type="button"
            aria-label="Adicionar música"
            title="Adicionar música"
            onClick={() => setIsChecked(true)}
          >
            <PlusCircle size={36} color="#f8fafc" weight="fill" />
          </IconButtons>

          <IconButtons
            type="button"
            aria-label="Reprodução aleatória"
            title="Aleatório"
            onClick={handleRandomizeMusic}
          >
            <ShuffleAngular size={32} color="#cbd5e1" weight="bold" />
          </IconButtons>
        </Icons>
      </IconsContainer>

      <TuneContainer ref={listRef}>
        {reverseMusic.map((music: Music, index: number) => (
          <TuneRepository
            key={music.id}
            id={music.id}
            index={index}
            name={music.title}
            Img={music.thumbnailUrl}
            playSongAtIndex={() => handlePlaySongAtIndexZero(index)}
            handleStartMusicWithIndex={() => handleStartMusicWithIndex(index)}
            playMusicAtIndex={playMusicAtIndexZero}
            pauseMusicAtIndex={pauseMusicAtIndexZero}
            playMusic={playMusic}
            pauseMusic={pauseMusic}
            handleRepeatMusic={handleRepeat}
            activeIndex={activeMusicIndex}
          />
        ))}
      </TuneContainer>
    </PlaylistContainer>
  );
}
