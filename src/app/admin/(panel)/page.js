import ActionForm from "@/components/admin/ActionForm";
import { requireAdmin } from "@/lib/auth";
import { all, getSettings } from "@/lib/db";
import { decideVip } from "../actions";

const LABEL = { pending: "Waiting", approved: "Approved", rejected: "Rejected" };

export default async function VipRequests() {
  await requireAdmin();
  const { vipLink, minDeposit } = getSettings();
  const rows = all("SELECT id, mt5_id, name, telegram, status, invite, created_at FROM vip_requests ORDER BY status = 'pending' DESC, id DESC LIMIT 300");
  return (
    <>
      <h1>VIP requests</h1>
      <p className="help">Find the MT5 ID in your ByteFX partner panel. Approve it only if it is under your link and has {minDeposit} or more. For safety, make a Telegram invite link limited to one person for each approval.</p>
      {!rows.length && <p className="empty">No requests. The VIP form is not on the website now, so students send their MT5 ID to you on Telegram.</p>}
      {rows.map((r) => (
        <article className="row" key={`${r.id}-${r.status}-${r.created_at}`}>
          <div className="row-info">
            <b>{r.mt5_id}</b>
            <span>{r.name}</span>
            <a href={`https://t.me/${r.telegram}`} target="_blank" rel="noopener noreferrer">@{r.telegram}</a>
            <span>{new Date(`${r.created_at.replace(" ", "T")}Z`).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}</span>
            <span className={`tag ${r.status}`}>{LABEL[r.status]}</span>
          </div>
          <ActionForm action={decideVip} className="invite">
            <input type="hidden" name="id" value={r.id} />
            <label>VIP group link<input name="invite" defaultValue={r.invite || vipLink} placeholder="https://t.me/+..." /></label>
            <button className="btn btn-small" name="intent" value="approve">{r.status === "approved" ? "Update link" : "Approve"}</button>
            {r.status !== "rejected" && <button className="plain danger" name="intent" value="reject">Reject</button>}
          </ActionForm>
        </article>
      ))}
    </>
  );
}
