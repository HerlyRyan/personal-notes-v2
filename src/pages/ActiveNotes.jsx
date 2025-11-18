import React from "react";
import NotesContent from "../components/note/NotesContent";
import useNotes from "../hooks/useNotes";
import Loading from "../components/Loading";

function ActiveNotes() {
  const [notes, loading, onDeleteHandler, onArchiveHandler] =
    useNotes("active");

  return (
    <>
      {loading ? (
        <Loading/>
      ) : (
        <NotesContent
          isArchive={false}
          notes={notes}
          onDelete={onDeleteHandler}
          onArchive={onArchiveHandler}
        />
      )}
    </>
  );
}

export default ActiveNotes;
