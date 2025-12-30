import { postJSON } from "./api";

export async function submitContact({ full_name, name, email, message, company }) {
  // ton backend accepte full_name OU name (alias)
  const payload = {
    ...(full_name ? { full_name } : {}),
    ...(name ? { name } : {}),
    email,
    message,
    ...(company ? { company } : {}),
  };
  return postJSON("/api/contact", payload);
}
