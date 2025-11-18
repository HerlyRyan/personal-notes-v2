import React from "react";
import {
  archiveNote,
  deleteNote,
  getActiveNotes,
  getArchivedNotes,
  unarchiveNote,
} from "../utils/api";

function useNotes(type) {
  const [notes, setNotes] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  React.useEffect(() => {
    async function fetchNotes() {
      setLoading(true);

      const request = type === "active" ? getActiveNotes : getArchivedNotes;

      const { error, data } = await request();

      await sleep(800);

      if (!error) {
        setNotes(data);
      }

      setLoading(false);
    }

    fetchNotes();
  }, [type]);

  function onSetNotes(id) {
    setNotes((prevNote) => prevNote.filter((note) => note.id !== id));
  }

  async function onDeleteHandler(id) {
    await deleteNote(id);

    onSetNotes(id);
  }

  async function onArchiveHandler(id) {
    await archiveNote(id);
    
    onSetNotes(id);
  }

  async function onActiveHandler(id) {
    await unarchiveNote(id);

    onSetNotes(id);
  }

  if (type === "active") {
    return [notes, loading, onDeleteHandler, onArchiveHandler];
  }

  return [notes, loading, onDeleteHandler, onActiveHandler];
}

export default useNotes;
