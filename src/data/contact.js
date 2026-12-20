export const contact = {
  // Isi nomor WhatsApp kamu dengan kode negara, misalnya diawali 62, tanpa tanda +.
  whatsappNumber: '+6285808344478',
  whatsappMessage: 'Halo Ervin, saya baru melihat portofoliomu dan tertarik mengajak ngobrol soal peluang bergabung di tim kami. Apakah saat ini sedang terbuka untuk diskusi?',
};

export function getWhatsAppUrl(number, message = '') {
  if (typeof number !== 'string' || !/^\+?[\d\s()-]+$/.test(number.trim())) return null;
  let digits = number.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = `62${digits.slice(1)}`;
  if (!/^[1-9]\d{9,14}$/.test(digits)) return null;
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}
