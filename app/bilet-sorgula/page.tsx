import { redirect } from 'next/navigation'

// Bilet satışı artık WhatsApp üzerinden yapıldığı için bilet sorgulama kapatıldı.
export default function BiletSorgula() {
  redirect('/')
}
