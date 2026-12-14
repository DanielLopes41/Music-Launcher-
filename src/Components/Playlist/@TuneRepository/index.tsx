import { api } from "../../../lib/axios";
import {
  ConfigButtons,
  IconButtons,
  MainMusicTrack,
  MusicData,
  MusicTrackImage,
  MusicTrackName,
} from "./styles";
import { Pause, Play, Repeat, RepeatOnce, Trash } from "phosphor-react";
import { useQueryClient } from "@tanstack/react-query";
import { ProgressBar } from "./ProgressBar";
import { useContext, useState } from "react";
import { MusicContext } from "../../../Contexts/MusicContext";

interface TuneRepositoryData {
  name: string;
  Img: string;
  id: number;
  playSongAtIndex: (index: number) => void;
  handleStartMusicWithIndex: (index: number) => void;
  handleRepeatMusic: () => void;
  playMusicAtIndex: () => void;
  pauseMusicAtIndex: () => void;
  playMusic: () => void;
  pauseMusic: () => void;
  activeIndex: number | null;
  index: number;
}

export function TuneRepository({
  name,
  Img,
  id,
  playSongAtIndex,
  handleRepeatMusic,
  pauseMusic,
  playMusic,
  activeIndex,
  index,
  handleStartMusicWithIndex,
}: TuneRepositoryData) {
  const queryClient = useQueryClient();
  const isActive = activeIndex === index;
  const {
    startSong,
    setStartSong,
    setLoop,
    startFirstSong,
    setStartFirstSong,
  } = useContext(MusicContext);
  const [loopControl, setLoopControl] = useState(false);

  async function deleteMusicFromUser() {
    try {
      await api.delete("/music", {
        data: { id },
      });
      pauseMusic();
      queryClient.invalidateQueries({ queryKey: ["userMusics"] });
    } catch {
      // handled silently if track is already removed
    }
  }

  return (
    <MainMusicTrack>
      <MusicData>
        <MusicTrackImage src={Img} alt={`Capa de ${name}`} />
        <MusicTrackName title={name}>{name}</MusicTrackName>
      </MusicData>

      <ProgressBar index={index} />

      <ConfigButtons>
        {index === 0 ? (
          startFirstSong ? (
            <IconButtons
              type="button"
              aria-label="Pausar"
              onClick={() => {
                pauseMusic();
                setStartFirstSong(false);
              }}
            >
              <Pause size={22} color="#f97316" weight="fill" />
            </IconButtons>
          ) : (
            <IconButtons
              type="button"
              aria-label="Reproduzir"
              onClick={() => {
                if (isActive) {
                  playMusic();
                } else {
                  playSongAtIndex(0);
                }
                setStartFirstSong(true);
              }}
            >
              <Play size={22} color="#f8fafc" weight="fill" />
            </IconButtons>
          )
        ) : startSong && isActive ? (
          <IconButtons
            type="button"
            aria-label="Pausar"
            onClick={() => {
              pauseMusic();
              setStartSong(false);
            }}
          >
            <Pause size={22} color="#f97316" weight="fill" />
          </IconButtons>
        ) : (
          <IconButtons
            type="button"
            aria-label="Reproduzir"
            onClick={() => {
              if (isActive) {
                playMusic();
              } else {
                handleStartMusicWithIndex(index);
              }
              setStartSong(true);
            }}
          >
            <Play size={22} color="#f8fafc" weight="fill" />
          </IconButtons>
        )}

        {loopControl === false ? (
          <IconButtons
            type="button"
            aria-label="Ativar repetição"
            onClick={() => {
              handleRepeatMusic();
              setLoopControl(true);
            }}
          >
            <Repeat size={22} color="#94a3b8" weight="bold" />
          </IconButtons>
        ) : (
          <IconButtons
            type="button"
            aria-label="Desativar repetição"
            onClick={() => {
              setLoop(false);
              setLoopControl(false);
            }}
          >
            <RepeatOnce size={22} color="#f97316" weight="fill" />
          </IconButtons>
        )}

        <IconButtons
          type="button"
          aria-label="Remover música"
          onClick={deleteMusicFromUser}
        >
          <Trash size={20} color="#f87171" weight="fill" />
        </IconButtons>
      </ConfigButtons>
    </MainMusicTrack>
  );
}
