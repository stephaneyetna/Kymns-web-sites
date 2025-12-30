import os
import ssl
import logging
from email.message import EmailMessage

import aiosmtplib

logger = logging.getLogger("kymnscorp-mailer")


def _b(v: str, default: str = "false") -> bool:
    return (v or default).strip().lower() == "true"


async def send_contact_email(
    *,
    full_name: str,
    email: str,
    company: str | None,
    message: str,
    contact_id: int | None = None,
) -> None:
    """
    Envoi email best-effort.
    - SMTP_USE_SSL=true  -> TLS direct (port 465) => use_tls=True
    - SMTP_USE_TLS=true  -> STARTTLS (port 587)  => start_tls=True
    """

    # Mail
    mail_from_name = os.getenv("MAIL_FROM_NAME", "KymnsCorp")
    mail_from_email = os.getenv("MAIL_FROM_EMAIL", "contact@kymnscorp.com")
    mail_to_email = os.getenv("MAIL_TO_EMAIL", "")

    # SMTP
    smtp_host = os.getenv("SMTP_HOST", "")
    smtp_port = int(os.getenv("SMTP_PORT", "465"))
    smtp_user = os.getenv("SMTP_USER", "")
    smtp_password = os.getenv("SMTP_PASSWORD", "")
    smtp_use_tls = _b(os.getenv("SMTP_USE_TLS", "false"))   # STARTTLS
    smtp_use_ssl = _b(os.getenv("SMTP_USE_SSL", "true"))    # TLS direct

    if not (smtp_host and smtp_user and smtp_password and mail_to_email):
        logger.warning("SMTP not configured. Skipping email send.")
        return

    msg = EmailMessage()
    subj_id = f" (id={contact_id})" if contact_id is not None else ""
    msg["Subject"] = f"[KymnsCorp] Nouveau message{subj_id} - {full_name}"
    msg["From"] = f"{mail_from_name} <{mail_from_email}>"
    msg["To"] = mail_to_email
    msg["Reply-To"] = email

    body = (
        f"ID: {contact_id or '-'}\n"
        f"Nom: {full_name}\n"
        f"Email: {email}\n"
        f"Entreprise: {company or '-'}\n\n"
        f"Message:\n{message}\n"
    )
    msg.set_content(body)

    # TLS context
    tls_context = ssl.create_default_context()

    # aiosmtplib:
    # - TLS direct (465): use_tls=True
    # - STARTTLS (587): start_tls=True
    await aiosmtplib.send(
        msg,
        hostname=smtp_host,
        port=smtp_port,
        username=smtp_user,
        password=smtp_password,
        use_tls=smtp_use_ssl,
        start_tls=smtp_use_tls,
        tls_context=tls_context,
        timeout=20,
    )
