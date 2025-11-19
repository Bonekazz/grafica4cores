export function createWhatsAppLink(message: string, phone?: string): string {
  const baseUrl = "https://wa.me";

  // encodeURIComponent garante que espaços, quebras de linha, acentos etc. 
  // fiquem corretos na URL
  const encodedMessage = encodeURIComponent(message);

  if (phone) {
    return `${baseUrl}/${phone}?text=${encodedMessage}`;
  }

  // Caso não queira fixar número, abre só com o texto (o usuário escolhe o contato)
  return `${baseUrl}/?text=${encodedMessage}`;
}
