import ActionForm from "@/components/admin/ActionForm";
import DeleteButton from "@/components/admin/DeleteButton";
import { requireAdmin } from "@/lib/auth";
import { getAllTestimonials } from "@/lib/db";
import { saveTestimonial } from "../../actions";

function TestimonialForm({ item = {}, next }) {
  return (
    <ActionForm action={saveTestimonial} className="row grid">
      {item.id && <input type="hidden" name="id" value={item.id} />}
      {item.approved === 0 && <p className="wide"><b>Waiting for your approval.</b> Sent from the website.</p>}
      <label className="wide">Message<textarea name="text" rows="3" maxLength="400" defaultValue={item.text} required /></label>
      <label>Student name<input name="name" maxLength="60" defaultValue={item.name} required /></label>
      <label>City (optional)<input name="place" maxLength="60" defaultValue={item.place} /></label>
      <label className="short">Order<input type="number" name="position" min="1" max="999" defaultValue={item.position ?? next} required /></label>
      <label className="short">Stars<select name="rating" defaultValue={item.rating ?? 0}>{["Not given", 1, 2, 3, 4, 5].map((n, i) => <option key={n} value={i}>{n}</option>)}</select></label>
      <div className="wide buttons"><button className="btn btn-small">{item.approved === 0 ? "Show on website" : item.id ? "Save message" : "Add message"}</button>{item.id && <DeleteButton />}</div>
    </ActionForm>
  );
}

export default async function TestimonialsAdmin() {
  await requireAdmin();
  const items = getAllTestimonials();
  return (
    <>
      <h1>Testimonials</h1>
      <p className="help">Reviews sent from the website wait here first. Cards named “Sample student” are placeholders: change them to real reviews or delete them. Show only real ones, and avoid reviews that promise profit.</p>
      {items.map((t) => <TestimonialForm key={`${t.id}-${t.approved}`} item={t} />)}
      <h2>Add a message</h2>
      <TestimonialForm key={`new-${items.at(-1)?.id}-${items.length}`} next={(items.at(-1)?.position ?? 0) + 1} />
    </>
  );
}
