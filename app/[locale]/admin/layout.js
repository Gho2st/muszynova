// Panel admina nie powinien trafić do wyszukiwarek (we wszystkich językach)
export const metadata = {
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return children;
}
