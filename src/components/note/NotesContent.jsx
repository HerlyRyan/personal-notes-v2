import { FiPlusSquare } from "react-icons/fi";
import EmptyNotes from "./EmptyNotes";
import NoteList from "./NoteList";
import SearchBar from "../SearchBar";
import { Link, useSearchParams } from "react-router-dom";
import React from "react";

function NotesContent(props) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = React.useState(() => {
    return searchParams.get("keyword") || "";
  });

  function onKeywordChangeHandler(keyword) {
    setKeyword(keyword);
    setSearchParams({ keyword });
  }

  const notes = React.useMemo(() => {
    const search = keyword.toLowerCase();
    return props.notes.filter((note) =>
      note.title.toLowerCase().includes(search)
    );
  }, [props.notes, keyword]);

  return (
    <div className="max-w-full m-2 flex flex-col gap-2">
      <SearchBar
        search={keyword}
        onChangeSearchHandler={onKeywordChangeHandler}
      />
      {notes.length === 0 ? (
        <EmptyNotes name={props.isArchive ? "Archive" : "Active"} />
      ) : (
        <NoteList
          notes={notes}
          onDelete={props.onDelete}
          onArchive={props.onArchive}
          onActive={props.onActive}
        />
      )}
    </div>
  );
}

export default NotesContent;
