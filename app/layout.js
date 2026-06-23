import './globals.css';

export const metadata = {
  title: 'Polla Mundial 2026 | MES de Occidente',
  description: 'Polla mundialista interna de MES de Occidente — pronostica, compite y gana.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
