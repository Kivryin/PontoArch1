import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Bell, Building2, Calendar, Home, MapPin, Users, LogOut, User, Settings } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { useState } from "react";

interface PontoArqLayoutProps {
  children: React.ReactNode;
}

export default function PontoArqLayout({ children }: PontoArqLayoutProps) {
  const { user, loading, isAuthenticated } = useAuth();
  const [location] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  
  const logoutMutation = trpc.auth.logout.useMutation({
    onSuccess: () => {
      window.location.href = "/";
    },
  });

  const { data: unreadCount } = trpc.notificacoes.unreadCount.useQuery(undefined, {
    enabled: isAuthenticated,
    refetchInterval: 30000,
  });

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="text-sm text-muted-foreground">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    window.location.href = getLoginUrl();
    return null;
  }

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const getInitials = (name?: string | null) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const isArquiteto = user?.role === "arquiteto";

  const navigation = [
    { name: "Dashboard", href: "/", icon: Home, show: true },
    { name: "Obras", href: "/obras", icon: Building2, show: true },
    { name: "Agenda", href: "/agenda", icon: Calendar, show: isArquiteto },
    { name: "Fornecedores", href: "/fornecedores", icon: Users, show: isArquiteto },
    { name: "Mapa", href: "/mapa", icon: MapPin, show: isArquiteto },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar - iOS Style */}
      <aside className="hidden lg:flex lg:flex-col w-72 bg-card border-r border-border/50">
        {/* Logo */}
        <div className="flex h-20 items-center justify-center border-b border-border/50 px-6">
          <img src="/logo.png" alt="PontoArq Solutions" className="h-12 w-auto" />
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-4 py-6">
          {navigation
            .filter((item) => item.show)
            .map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <span
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium smooth-transition ${
                      isActive
                        ? "bg-accent text-foreground ios-shadow"
                        : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.name}
                  </span>
                </Link>
              );
            })}
        </nav>

        {/* User Profile */}
        <div className="border-t border-border/50 p-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="w-full justify-start gap-3 px-3 py-6 h-auto hover:bg-secondary/50 rounded-xl smooth-transition">
                <Avatar className="h-10 w-10 ring-2 ring-accent/20">
                  <AvatarImage src={user?.avatar || undefined} />
                  <AvatarFallback className="bg-accent text-foreground font-semibold">
                    {getInitials(user?.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start text-left">
                  <span className="text-sm font-semibold text-foreground">{user?.name || "Usuário"}</span>
                  <span className="text-xs text-muted-foreground capitalize">{user?.role}</span>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 glass rounded-xl p-2">
              <DropdownMenuLabel className="text-xs text-muted-foreground uppercase tracking-wide">
                Minha Conta
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-border/50" />
              <DropdownMenuItem asChild className="rounded-lg cursor-pointer">
                <Link href="/perfil">
                  <span className="flex items-center gap-2 w-full">
                    <User className="h-4 w-4" />
                    Perfil
                  </span>
                </Link>
              </DropdownMenuItem>
              {isArquiteto && (
                <DropdownMenuItem asChild className="rounded-lg cursor-pointer">
                  <Link href="/configuracoes">
                    <span className="flex items-center gap-2 w-full">
                      <Settings className="h-4 w-4" />
                      Configurações
                    </span>
                  </Link>
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator className="bg-border/50" />
              <DropdownMenuItem onClick={handleLogout} className="rounded-lg cursor-pointer text-destructive">
                <LogOut className="h-4 w-4 mr-2" />
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header - iOS Style */}
        <header className="flex h-20 items-center gap-4 border-b border-border/50 bg-card/50 backdrop-blur-xl px-8">
          <div className="flex flex-1 items-center gap-4">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-xl">
              <Input
                type="search"
                placeholder="Buscar obras, fornecedores, clientes..."
                className="pl-4 pr-4 h-11 rounded-xl border-border/50 bg-secondary/30 focus:bg-card smooth-transition"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative h-11 w-11 rounded-xl hover:bg-secondary/50 smooth-transition">
                  <Bell className="h-5 w-5" />
                  {unreadCount && unreadCount > 0 && (
                    <Badge
                      variant="destructive"
                      className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                    >
                      {unreadCount}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 glass rounded-xl p-2">
                <DropdownMenuLabel className="text-xs text-muted-foreground uppercase tracking-wide">
                  Notificações
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border/50" />
                <div className="p-3 text-sm text-muted-foreground">
                  {unreadCount && unreadCount > 0
                    ? `Você tem ${unreadCount} notificação${unreadCount > 1 ? "ões" : ""} não lida${unreadCount > 1 ? "s" : ""}`
                    : "Nenhuma notificação nova"}
                </div>
                <DropdownMenuItem asChild className="rounded-lg cursor-pointer">
                  <Link href="/notificacoes">Ver todas</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu */}
            <div className="lg:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-11 w-11 rounded-xl">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user?.avatar || undefined} />
                      <AvatarFallback>{getInitials(user?.name)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 glass rounded-xl p-2">
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span className="font-semibold">{user?.name || "Usuário"}</span>
                      <span className="text-xs text-muted-foreground capitalize">{user?.role}</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-border/50" />
                  {navigation
                    .filter((item) => item.show)
                    .map((item) => (
                      <DropdownMenuItem key={item.name} asChild className="rounded-lg cursor-pointer">
                        <Link href={item.href}>
                          <span className="flex items-center gap-2">
                            <item.icon className="h-4 w-4" />
                            {item.name}
                          </span>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  <DropdownMenuSeparator className="bg-border/50" />
                  <DropdownMenuItem asChild className="rounded-lg cursor-pointer">
                    <Link href="/perfil">
                      <span className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Perfil
                      </span>
                    </Link>
                  </DropdownMenuItem>
                  {isArquiteto && (
                    <DropdownMenuItem asChild className="rounded-lg cursor-pointer">
                      <Link href="/configuracoes">
                        <span className="flex items-center gap-2">
                          <Settings className="h-4 w-4" />
                          Configurações
                        </span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator className="bg-border/50" />
                  <DropdownMenuItem onClick={handleLogout} className="rounded-lg cursor-pointer text-destructive">
                    <LogOut className="h-4 w-4 mr-2" />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
