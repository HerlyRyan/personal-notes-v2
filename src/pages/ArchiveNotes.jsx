import React from "react";
import NotesContent from "../components/note/NotesContent";
import useNotes from "../hooks/useNotes";
import Loading from "../components/Loading";

function ArchiveNotes() {
  const [notes, loading, onDeleteHandler, onActiveHandler] = useNotes("archive");

  return (
    <>
      {loading ? (
        <Loading/>
      ) : (
        <NotesContent
          isArchive={true}
          notes={notes ?? []}
          onDelete={onDeleteHandler}
          onActive={onActiveHandler}
        />
      )}
    </>
  );
}

export default ArchiveNotes;
