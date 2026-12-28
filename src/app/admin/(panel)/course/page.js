import ActionForm from "@/components/admin/ActionForm";
import DeleteButton from "@/components/admin/DeleteButton";
import { CHAPTERS } from "@/data/site";
import { requireAdmin } from "@/lib/auth";
import { getChapters } from "@/lib/db";
import { saveChapter } from "../../actions";

function ChapterForm({ chapter = {}, next }) {
  return (
    <ActionForm action={saveChapter} className="row grid">
      {chapter.id && <input type="hidden" name="id" value={chapter.id} />}
      <label className="short">Order<input type="number" name="position" min="1" max="999" defaultValue={chapter.position ?? next} required /></label>
      <label>Chapter name<input name="title" maxLength="80" defaultValue={chapter.title} required /></label>
      <label className="wide">Description<textarea name="text" rows="2" maxLength="300" defaultValue={chapter.text} /></label>
      <label>YouTube video (optional)<input name="video" defaultValue={chapter.video ? `https://youtu.be/${chapter.video}` : ""} placeholder="https://youtu.be/..." /></label>
      <label>Drawing, shown when there is no video
        <select name="art" defaultValue={chapter.art}>{CHAPTERS.map((c) => <option key={c.art} value={c.art}>{c.title}</option>)}</select>
      </label>
      <label className="wide check"><input type="checkbox" name="free" defaultChecked={Boolean(chapter.free)} />This chapter is free</label>
      <div className="wide buttons"><button className="btn btn-small">{chapter.id ? "Save chapter" : "Add chapter"}</button>{chapter.id && <DeleteButton />}</div>
    </ActionForm>
  );
}

export default async function CourseAdmin() {
  await requireAdmin();
  const chapters = getChapters();
  return (
    <>
      <h1>Course</h1>
      <p className="help">Anyone can watch a video you add here, even if it is unlisted on YouTube. Do not add paid lessons.</p>
      {chapters.map((c) => <ChapterForm key={c.id} chapter={c} />)}
      <h2>Add a chapter</h2>
      <ChapterForm key={`new-${chapters.at(-1)?.id}-${chapters.length}`} next={(chapters.at(-1)?.position ?? 0) + 1} />
    </>
  );
}
