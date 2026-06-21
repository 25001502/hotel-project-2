export function FloatingContact({ config }) {
  const url = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(config.whatsappMessage)}`;

  return (
    <a className="floating-contact" href={url} target="_blank" rel="noreferrer">
      WhatsApp
    </a>
  );
}
