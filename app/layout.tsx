import './globals.css';
export const metadata={title:'DILEMME — Deux choix. Tu dois trancher.',manifest:'/manifest.webmanifest',referrer:'no-referrer',description:'Des choix impossibles. Vote et découvre les choix des autres.',icons:{icon:'/mascot-icon-64-v1.png',apple:'/mascot-icon-180-v1.png'}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="fr"><body>{children}</body></html>}
