import { useAuth } from "@/_core/hooks/useAuth";
import PontoArqLayout from "@/components/PontoArqLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Settings, Bell, Shield, Palette } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Configuracoes() {
  const { user } = useAuth();
  const [notificacoes, setNotificacoes] = useState({
    email: true,
    push: false,
    mensagens: true,
    atualizacoes: true,
  });

  const handleSaveNotificacoes = () => {
    toast.success("Configurações salvas com sucesso!");
  };

  if (user?.role !== "arquiteto") {
    return (
      <PontoArqLayout>
        <div className="flex flex-col items-center justify-center h-full">
          <Settings className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold mb-2">Acesso Restrito</h2>
          <p className="text-muted-foreground">Apenas arquitetos podem acessar as configurações.</p>
        </div>
      </PontoArqLayout>
    );
  }

  return (
    <PontoArqLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Configurações</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Personalize sua experiência no PontoArq
          </p>
        </div>

        {/* Notifications */}
        <Card className="ios-shadow rounded-2xl border-border/50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent rounded-xl">
                <Bell className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Notificações</CardTitle>
                <CardDescription>Gerencie como você recebe notificações</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl">
                <div className="space-y-0.5">
                  <Label htmlFor="notif-email" className="font-medium">
                    Notificações por Email
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Receba atualizações importantes por email
                  </p>
                </div>
                <Switch
                  id="notif-email"
                  checked={notificacoes.email}
                  onCheckedChange={(checked) =>
                    setNotificacoes({ ...notificacoes, email: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl">
                <div className="space-y-0.5">
                  <Label htmlFor="notif-push" className="font-medium">
                    Notificações Push
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Receba notificações em tempo real no navegador
                  </p>
                </div>
                <Switch
                  id="notif-push"
                  checked={notificacoes.push}
                  onCheckedChange={(checked) =>
                    setNotificacoes({ ...notificacoes, push: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl">
                <div className="space-y-0.5">
                  <Label htmlFor="notif-mensagens" className="font-medium">
                    Novas Mensagens
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Seja notificado quando receber mensagens no chat
                  </p>
                </div>
                <Switch
                  id="notif-mensagens"
                  checked={notificacoes.mensagens}
                  onCheckedChange={(checked) =>
                    setNotificacoes({ ...notificacoes, mensagens: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl">
                <div className="space-y-0.5">
                  <Label htmlFor="notif-atualizacoes" className="font-medium">
                    Atualizações de Obras
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Receba notificações sobre mudanças nas obras
                  </p>
                </div>
                <Switch
                  id="notif-atualizacoes"
                  checked={notificacoes.atualizacoes}
                  onCheckedChange={(checked) =>
                    setNotificacoes({ ...notificacoes, atualizacoes: checked })
                  }
                />
              </div>
            </div>

            <Button
              onClick={handleSaveNotificacoes}
              className="w-full rounded-xl bg-accent text-foreground hover:bg-accent/90"
            >
              Salvar Preferências
            </Button>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card className="ios-shadow rounded-2xl border-border/50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent rounded-xl">
                <Palette className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Aparência</CardTitle>
                <CardDescription>Personalize a interface do sistema</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-secondary/30 rounded-xl">
                <Label className="font-medium">Tema</Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Tema claro ativado • Tema escuro será implementado em breve
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Security */}
        <Card className="ios-shadow rounded-2xl border-border/50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent rounded-xl">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <CardTitle>Privacidade e Segurança</CardTitle>
                <CardDescription>Controle suas configurações de privacidade</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full rounded-xl" disabled>
              Gerenciar Dados
            </Button>
            <Button variant="outline" className="w-full rounded-xl text-destructive" disabled>
              Excluir Conta
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              Funcionalidades de privacidade serão implementadas em breve
            </p>
          </CardContent>
        </Card>
      </div>
    </PontoArqLayout>
  );
}
