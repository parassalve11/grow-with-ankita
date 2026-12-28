"use client";
import { useState } from "react";

// The keys matter: without them React turns the clicked "Delete" button into the submit button,
// and the same click deletes the row without asking.
export default function DeleteButton() {
  const [sure, setSure] = useState(false);
  if (!sure) return <button key="ask" type="button" className="plain" onClick={() => setSure(true)}>Delete</button>;
  return [
    <button key="yes" type="submit" name="intent" value="delete" className="plain danger" formNoValidate>Yes, delete</button>,
    <button key="no" type="button" className="plain" onClick={() => setSure(false)}>Keep it</button>,
  ];
}
