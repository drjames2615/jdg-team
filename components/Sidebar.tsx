import Link from 'next/link';

const links = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/tasks', label: 'Tasks' },
  { href: '/projects', label: 'Projects' },
  { href: '/announcements', label: 'Announcements' },
  { href: '/schedule', label: 'Schedule' },
  { href: '/analytics', label: 'Analytics' },
  { href: '/notifications', label: 'Notifications' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-teal-900 text-white flex flex-col shrink-0 min-h-screen">
      <div className="p-5 text-lg font-semibold border-b border-teal-800">
        James Dental Group
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block px-3 py-2.5 rounded-lg text-sm hover:bg-teal-800 transition"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-teal-800 text-xs text-teal-200">
        Team Hub
      </div>
    </aside>
  );
}
