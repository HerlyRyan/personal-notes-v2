import NoteItem from "./NoteItem";

function NoteList({ notes, onDelete, onArchive, onActive }) {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-2 items-center">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          id={note.id}
          title={note.title}
          body={note.body}
          createdAt={note.createdAt}
          archived={note.archived}
          onDelete={onDelete}
          onArchive={onArchive}
          onActive={onActive}
          {...notes}
        />
      ))}
    </div>
  );
}

export default NoteList;
