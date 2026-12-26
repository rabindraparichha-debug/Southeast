import { permanentRedirect } from 'next/navigation';
import { CITY_PATH } from '@/lib/site-paths';

// One city so far: /tiffin-service goes to its page (G1).
export default function TiffinServicePage() {
  permanentRedirect(CITY_PATH);
}
