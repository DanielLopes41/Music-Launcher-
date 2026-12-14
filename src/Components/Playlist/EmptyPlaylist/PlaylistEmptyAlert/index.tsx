import {
  EmptyPlaylistContainer,
  EmptyPlaylistMessage,
  IconButtons,
} from "./styles";
import { MusicNotesPlus } from "phosphor-react";
import { useState } from "react";
import { AddMusic } from "../../AddMusic";

export function PlaylistEmptyAlert() {
  const [isChecked, setIsChecked] = useState(false);

  return isChecked ? (
    <AddMusic />
  ) : (
    <EmptyPlaylistContainer>
      <div className="empty-card">
        <MusicNotesPlus size={56} color="#f97316" weight="duotone" />
        <EmptyPlaylistMessage>
          Sua playlist está vazia. Que tal adicionar sua primeira música?
        </EmptyPlaylistMessage>
        <IconButtons type="button" onClick={() => setIsChecked(true)}>
          Adicionar música
        </IconButtons>
      </div>
    </EmptyPlaylistContainer>
  );
}
