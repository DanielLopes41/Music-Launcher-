import { useState } from "react";
import { api } from "../../../lib/axios";
import { ArtworkWrapper, Div, Icon, Music, MusicName, Span } from "./styles";
import { CheckCircle, PlusCircle } from "phosphor-react";
import { useQueryClient } from "@tanstack/react-query";

export interface MusicData {
  Img: string;
  Name: string;
  id: number;
}

export function MusicCard({ Img, Name, id }: MusicData) {
  const [added, setAdded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const queryClient = useQueryClient();

  async function linkMusicWithUser() {
    if (isSaving) return;
    setIsSaving(true);
    try {
      await api.put("/music", {
        musicId: id,
      });
      setAdded(true);
      queryClient.invalidateQueries({ queryKey: ["userMusics"] });
    } catch {
      setAdded(false);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Div>
      <ArtworkWrapper>
        <Music src={Img} alt={`Capa de ${Name}`} loading="lazy" />
        <Icon
          type="button"
          className="element-hover"
          $added={added}
          disabled={isSaving}
          title={added ? "Adicionada à playlist" : "Adicionar à playlist"}
          aria-label={added ? "Adicionada à playlist" : `Adicionar ${Name} à playlist`}
          onClick={linkMusicWithUser}
        >
          {added ? (
            <CheckCircle size={44} color="#22c55e" weight="fill" />
          ) : (
            <PlusCircle size={44} color="#f97316" weight="fill" />
          )}
        </Icon>
      </ArtworkWrapper>
      <Span>
        <MusicName title={Name}>{Name}</MusicName>
      </Span>
    </Div>
  );
}
