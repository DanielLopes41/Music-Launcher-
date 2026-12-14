import {
  Container,
  InputContainer,
  LoadingMessage,
  PlusCircleButton,
  SpaceToAddMusic,
  SubmitButton,
  Title,
  UrlInput,
} from "./styles";
import { ArrowUUpLeft, MusicNotes } from "phosphor-react";
import { useEffect, useState } from "react";
import { MusicTrack } from "../MusicTrack";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { PlaylistEmptyAlert } from "../EmptyPlaylist/PlaylistEmptyAlert";
import { api } from "../../../lib/axios";
import { Music } from "../../Home/MusicLibrary";
import * as zod from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "../../Authenticate/styles";
import Amplitude from "amplitudejs";

const addMusicFormConfig = zod.object({
  musicUrl: zod.string().trim().url({ message: "Informe uma URL válida" }),
});

type AddMusicFormConfigType = zod.infer<typeof addMusicFormConfig>;

export function AddMusic() {
  const queryClient = useQueryClient();
  const { data: Musics = [] } = useQuery<Music[]>({
    queryKey: ["userMusics"],
    queryFn: async () => {
      const response = await api.get("/users");
      return response.data.Music ?? [];
    },
  });

  const [returnToPlaylist, setReturnToPlaylist] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<AddMusicFormConfigType>({
    resolver: zodResolver(addMusicFormConfig),
  });

  useEffect(() => {
    Amplitude.pause();
  }, []);

  async function handleAddMusic(data: AddMusicFormConfigType) {
    setIsLoading(true);
    try {
      await api.post("/music", {
        url: data.musicUrl,
      });
      reset({ musicUrl: "" });
      queryClient.invalidateQueries({ queryKey: ["userMusics"] });
      setReturnToPlaylist(true);
    } catch {
      setError("musicUrl", {
        message: "Ocorreu um erro ao adicionar a música. Tente novamente.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return returnToPlaylist ? (
    Musics.length === 0 ? (
      <PlaylistEmptyAlert />
    ) : (
      <MusicTrack />
    )
  ) : (
    <Container>
      <SpaceToAddMusic onSubmit={handleSubmit(handleAddMusic)} noValidate>
        <div className="top-row">
          <Title>
            <MusicNotes size={26} color="#f97316" weight="fill" />
            Adicionar música por link
          </Title>
          <PlusCircleButton
            type="button"
            aria-label="Voltar para playlist"
            onClick={() => setReturnToPlaylist(true)}
          >
            <ArrowUUpLeft size={22} color="#cbd5e1" weight="bold" />
            <span>Voltar</span>
          </PlusCircleButton>
        </div>

        <InputContainer>
          <UrlInput
            type="url"
            placeholder="https://..."
            {...register("musicUrl")}
          />
          {errors.musicUrl && (
            <ErrorMessage>{errors.musicUrl.message}</ErrorMessage>
          )}
          {isLoading && <LoadingMessage>Processando música...</LoadingMessage>}
        </InputContainer>

        <SubmitButton type="submit" disabled={isLoading}>
          {isLoading ? "Adicionando..." : "Adicionar à Playlist"}
        </SubmitButton>
      </SpaceToAddMusic>
    </Container>
  );
}
