import ActionForm from "@/components/admin/ActionForm";
import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/db";
import { saveSettings } from "../../actions";

const FIELDS = [
  ["bytefx", "ByteFX account link"],
  ["telegramChannel", "Free Telegram channel"],
  ["telegramChat", "Ankita's Telegram chat"],
  ["youtube", "YouTube channel"],
  ["instagram", "Instagram"],
  ["vipLink", "VIP group link, filled in for each approval (never shown publicly)"],
  ["minDeposit", "Minimum deposit for VIP"],
];

export default async function LinksAdmin() {
  await requireAdmin();
  const s = getSettings();
  return (
    <>
      <h1>Links</h1>
      <ActionForm action={saveSettings} className="stack">
        {FIELDS.map(([key, label]) => <label key={key}>{label}<input name={key} defaultValue={s[key]} /></label>)}
        <label>Live player thumbnail (any YouTube video link)<input name="livePoster" defaultValue={`https://youtu.be/${s.livePoster}`} /></label>
        <button className="btn">Save links</button>
      </ActionForm>
    </>
  );
}
