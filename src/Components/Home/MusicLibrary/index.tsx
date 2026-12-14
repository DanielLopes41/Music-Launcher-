import { api } from "../../../lib/axios";
import { MusicCard } from "../MusicCard";
import {
  Container,
  HeaderBlock,
  P,
  SkeletonCard,
  StateMessage,
  Subtitle,
  TrackContainer,
} from "./styles";
import { useQuery } from "@tanstack/react-query";

export interface Music {
  title: string;
  thumbnailUrl: string;
  cloudinaryUrl: string;
  id: number;
}

export function MusicLibrary() {
  const {
    data: Musics = [],
    isLoading,
    isError,
  } = useQuery<Music[]>({
    queryKey: ["musics"],
    queryFn: async () => {
      const response = await api.get("/music");
      return response.data;
    },
  });

  const featuredMusics = Musics.slice(0, 14);

  return (
    <TrackContainer>
      <HeaderBlock>
        <P>Nossas Sugestões</P>
        <Subtitle>
          Explore faixas recomendadas e adicione à sua playlist com um clique.
        </Subtitle>
      </HeaderBlock>

      {isLoading ? (
        <Container>
          {Array.from({ length: 8 }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </Container>
      ) : isError ? (
        <StateMessage>
          Não foi possível carregar as músicas agora. Verifique a conexão com a
          API e tente novamente.
        </StateMessage>
      ) : featuredMusics.length === 0 ? (
        <StateMessage>
          Nenhuma música disponível no catálogo no momento.
        </StateMessage>
      ) : (
        <Container>
          {featuredMusics.map((music) => (
            <MusicCard
              Img={music.thumbnailUrl}
              key={music.id}
              Name={music.title}
              id={music.id}
            />
          ))}
        </Container>
      )}
    </TrackContainer>
  );
}
