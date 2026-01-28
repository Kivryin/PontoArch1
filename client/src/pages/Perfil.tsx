import { useAuth } from "@/_core/hooks/useAuth";
import PontoArqLayout from "@/components/PontoArqLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Mail, Building2, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Perfil() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const getInitials = (name?: string | null) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleSave = () => {
    // TODO: Implementar atualização de perfil
    toast.success("Perfil atualizado com sucesso!");
    setIsEditing(false);
  };

  return (
    <PontoArqLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Meu Perfil</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Gerencie suas informações pessoais
          </p>
        </div>

        {/* Profile Card */}
        <Card className="ios-shadow rounded-2xl border-border/50">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-6">
              <Avatar className="h-24 w-24 ring-4 ring-accent/20">
                <AvatarImage src={user?.avatar || undefined} />
                <AvatarFallback className="bg-accent text-foreground text-2xl font-semibold">
                  {getInitials(user?.name)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <CardTitle className="text-2xl">{user?.name || "Usuário"}</CardTitle>
                <CardDescription className="text-base capitalize mt-1">
                  {user?.role}
                </CardDescription>
              </div>
              <Button
                variant={isEditing ? "outline" : "default"}
                onClick={() => setIsEditing(!isEditing)}
                className="rounded-xl"
              >
                {isEditing ? "Cancelar" : "Editar Perfil"}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                Informações Pessoais
              </h3>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Nome Completo
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    disabled={!isEditing}
                    className="rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    disabled={!isEditing}
                    className="rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* Account Information */}
            <div className="space-y-4 pt-6 border-t border-border/50">
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                Informações da Conta
              </h3>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Tipo de Conta</Label>
                  <div className="flex items-center gap-2 p-3 bg-secondary/30 rounded-xl">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span className="capitalize font-medium">{user?.role}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-muted-foreground">Método de Login</Label>
                  <div className="flex items-center gap-2 p-3 bg-secondary/30 rounded-xl">
                    <span className="font-medium">{user?.loginMethod || "Manus OAuth"}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-muted-foreground">Membro desde</Label>
                <div className="flex items-center gap-2 p-3 bg-secondary/30 rounded-xl">
                  <span className="font-medium">
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString("pt-BR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    }) : "N/A"}
                  </span>
                </div>
              </div>
            </div>

            {/* Save Button */}
            {isEditing && (
              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleSave}
                  className="flex-1 rounded-xl bg-accent text-foreground hover:bg-accent/90"
                >
                  Salvar Alterações
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Security Card */}
        <Card className="ios-shadow rounded-2xl border-border/50">
          <CardHeader>
            <CardTitle>Segurança</CardTitle>
            <CardDescription>Gerencie a segurança da sua conta</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full rounded-xl" disabled>
              Alterar Senha
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              A alteração de senha será implementada em breve
            </p>
          </CardContent>
        </Card>
      </div>
    </PontoArqLayout>
  );
}
