import { Link, Outlet, useLocation } from 'react-router-dom';
import { Package, ShoppingCart, MessageSquare, HelpCircle, MessageCircle, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Produtos', href: '/products', icon: Package },
  { name: 'Pedidos', href: '/orders', icon: ShoppingCart },
  { name: 'SAC', href: '/tickets', icon: MessageSquare },
  { name: 'Perguntas', href: '/questions', icon: HelpCircle },
  { name: 'Chat', href: '/conversations', icon: MessageCircle },
  { name: 'Configurações', href: '/settings', icon: Settings },
];

export function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-screen">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-card">
          <div className="flex h-16 items-center border-b px-6">
            <img src="/logo.png" alt="Magalu" className="w-3/4 h-auto pt-8 block mx-auto" />
            {/* <h1 className="text-xl font-bold text-primary">Magalu Dashboard</h1> */}
          </div>
          <nav className="space-y-1 p-4">
            {navigation.map((item) => {
              const isActive = location.pathname.startsWith(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
