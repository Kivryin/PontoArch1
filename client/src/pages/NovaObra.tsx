import { useAuth } from "@/_core/hooks/useAuth";
import PontoArqLayout from "@/components/PontoArqLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, Building2, Loader2 } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function NovaObra() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    nome: "",
    descricao: "",
    endereco: "",
  });

  const createObraMutation = trpc.obras.create.useMutation({
    onSuccess: () => {
      toast.success("Obra criada com sucesso!");
      setLocation("/obras");
    },
    onError: (error) => {
      toast.error(error.message || "Erro ao criar obra");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nome.trim()) {
      toast.error("Nome da obra é obrigatório");
      return;
    }

    createObraMutation.mutate({
      nome: formData.nome.trim(),
      descricao: formData.descricao.trim() || undefined,
      endereco: formData.endereco.trim() || undefined,
    });
  };

  if (user?.role !== "arquiteto") {
    return (
      <PontoArqLayout>
        <div className="flex flex-col items-center justify-center h-full">
          <Building2 className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold mb-2">Acesso Restrito</h2>
          <p className="text-muted-foreground">Apenas arquitetos podem criar obras.</p>
        </div>
      </PontoArqLayout>
    );
  }

  return (
    <PontoArqLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/")}
            className="rounded-xl"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Nova Obra</h1>
            <p className="text-sm text-muted-foreground">Cadastre um novo projeto</p>
          </div>
        </div>

        {/* Form */}
        <Card className="ios-shadow rounded-2xl border-border/50">
          <CardHeader>
            <CardTitle>Informações da Obra</CardTitle>
            <CardDescription>Preencha os dados básicos do projeto</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nome */}
              <div className="space-y-2">
                <Label htmlFor="nome">Nome da Obra *</Label>
                <Input
                  id="nome"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  placeholder="Ex: Residência Silva"
                  required
                  className="rounded-xl"
                />
              </div>

              {/* Descrição */}
              <div className="space-y-2">
                <Label htmlFor="descricao">Descrição</Label>
                <Textarea
                  id="descricao"
                  value={formData.descricao}
                  onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                  placeholder="Descreva o projeto..."
                  rows={4}
                  className="rounded-xl"
                />
              </div>

              {/* Endereço */}
              <div className="space-y-2">
                <Label htmlFor="endereco">Endereço</Label>
                <Input
                  id="endereco"
                  value={formData.endereco}
                  onChange={(e) => setFormData({ ...formData, endereco: e.target.value })}
                  placeholder="Rua, número, complemento"
                  className="rounded-xl"
                />
              </div>



              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setLocation("/")}
                  className="flex-1 rounded-xl"
                  disabled={createObraMutation.isPending}
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  className="flex-1 rounded-xl bg-accent text-foreground hover:bg-accent/90"
                  disabled={createObraMutation.isPending}
                >
                  {createObraMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Criando...
                    </>
                  ) : (
                    <>
                      <Building2 className="mr-2 h-4 w-4" />
                      Criar Obra
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </PontoArqLayout>
  );
}
