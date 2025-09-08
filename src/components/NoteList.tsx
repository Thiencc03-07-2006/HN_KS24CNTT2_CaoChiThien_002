import { useEffect, useState } from "react";
interface Note {
  id: number;
  content: string;
}
export default function NoteList() {
  const [input, setInput] = useState("");
  const [noteList, setNoteList] = useState<Note[]>(
    JSON.parse(localStorage.getItem("noteList") || "[]")
  );
  const [type, setType] = useState<"add" | number>("add");
  const [error, setError] = useState(false);
  useEffect(() => {
    localStorage.setItem("noteList", JSON.stringify(noteList));
  }, [noteList]);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === "") {
      setError(true);
    } else {
      setError(false);
      if (type === "add") {
        setNoteList([
          ...noteList,
          {
            id: noteList.length > 0 ? noteList[noteList.length - 1].id + 1 : 1,
            content: input.trim(),
          },
        ]);
      } else {
        const temp = [...noteList];
        const index = temp.findIndex((t) => t.id === type);
        if (index != -1) {
          temp[index].content = input.trim();
        }
        setNoteList([...temp]);
        setType("add");
      }
      setInput("");
    }
  };
  const handleClick = (id: number) => {
    const confirmDelete = confirm("Bạn có muốn xóa không");
    if (confirmDelete) {
      setNoteList(noteList.filter((t) => t.id != id));
    }
  };
  return (
    <div className="bg-[#202020] rounded-[10px]">
      <form
        onSubmit={handleSubmit}
        className="bg-[#ffc53d] p-[24px] rounded-t-[10px]"
      >
        <div className="flex justify-between">
          <h1>STICKY NOTE</h1>
          <button>🗃️</button>
        </div>
        <input
          onChange={handleChange}
          className="bg-[#333333] w-[100%] rounded-[5px] h-[100px] text-white"
          value={input}
          type="text"
        />
        {error && (
          <p className="text-red-500">Nội dung gi chú không được trống</p>
        )}
      </form>
      <div className="p-[24px] flex flex flex-col gap-[24px]">
        {noteList.map((t) => (
          <div
            className="flex justify-between min-h-[50px] bg-[#333333] text-white border-t-[5px] border-[#ffc53d] rounded-[5px] p-[10px]"
            key={t.id}
          >
            <p>{t.content}</p>
            <p className="flex gap-[10px]">
              <button
                onClick={() => {
                  setType(t.id), setInput(t.content);
                }}
              >
                ✏️
              </button>
              <button onClick={() => handleClick(t.id)}>🗑️</button>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
