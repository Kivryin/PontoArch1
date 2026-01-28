import { useAuth } from "@/_core/hooks/useAuth";
import PontoArqLayout from "@/components/PontoArqLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Phone, MapPin, Plus, Users, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function Fornecedores() {
  const { user } = useAuth();
  const { data: fornecedores, isLoading, refetch } = trpc.fornecedores.list.useQuery();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    nomeEmpresa: "",
    tipoServico: "outros" as "vidracaria" | "metalurgica" | "marcenaria" | "moveis" | "persianas" | "piso_vinilico" | "iluminacao" | "outros",
    descricao: "",
    endereco: "",
    telefone: "",
    whatsapp: "",
    email: "",
  });

  const createFornecedorMutation = trpc.fornecedores.create.useMutation({
    onSuccess: () => {
      toast.success("Fornecedor criado com sucesso");
      setIsDialogOpen(false);
      refetch();
      setFormData({
        nomeEmpresa: "",
        tipoServico: "outros",
        descricao: "",
        endereco: "",
        telefone: "",
        whatsapp: "",
        email: "",
      });
    },
    onError: (error: any) => {
      toast.error(error.message || "Erro ao criar fornecedor");
    },
  });

  const deleteFornecedorMutation = trpc.fornecedores.delete.useMutation({
    onSuccess: () => {
      toast.success("Fornecedor excluído com sucesso");
      refetch();
    },
    onError: (error: any) => {
      toast.error(error.message || "Erro ao excluir fornecedor");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nomeEmpresa || !formData.tipoServico) {
      toast.error("Preencha os campos obrigatórios");
      return;
    }
    createFornecedorMutation.mutate(formData);
  };

  const handleDeleteFornecedor = (fornecedorId: number) => {
    if (confirm("Tem certeza que deseja excluir este fornecedor?")) {
      deleteFornecedorMutation.mutate({ id: fornecedorId });
    }
  };

  const getTipoLabel = (tipo: string) => {
    const labels: Record<string, string> = {
      vidracaria: "Vidraçaria",
      metalurgica: "Metalúrgica",
      marcenaria: "Marcenaria",
      moveis: "Móveis",
      persianas: "Persianas",
      piso_vinilico: "Piso Vinílico",
      iluminacao: "Iluminação",
      outros: "Outros",
    };
    return labels[tipo] || tipo;
  };

  const getTipoColor = (tipo: string) => {
    const colors: Record<string, string> = {
      vidracaria: "bg-blue-100 text-blue-800 border-blue-200",
      metalurgica: "bg-gray-100 text-gray-800 border-gray-200",
      marcenaria: "bg-amber-100 text-amber-800 border-amber-200",
      moveis: "bg-purple-100 text-purple-800 border-purple-200",
      persianas: "bg-green-100 text-green-800 border-green-200",
      piso_vinilico: "bg-orange-100 text-orange-800 border-orange-200",
      iluminacao: "bg-yellow-100 text-yellow-800 border-yellow-200",
      outros: "bg-gray-100 text-gray-800 border-gray-200",
    };
    return colors[tipo] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  if (user?.role !== "arquiteto") {
    return (
      <PontoArqLayout>
        <div className="text-center py-12">
          <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Acesso Restrito</h2>
          <p className="text-muted-foreground">
            Apenas arquitetos podem acessar a lista de fornecedores.
          </p>
        </div>
      </PontoArqLayout>
    );
  }

  return (
    <PontoArqLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Fornecedores</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Gerencie sua rede de fornecedores e prestadores de serviço
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-xl bg-accent text-foreground hover:bg-accent/90">
                <Plus className="h-4 w-4 mr-2" />
                Novo Fornecedor
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <form onSubmit={handleSubmit}>
                <DialogHeader>
                  <DialogTitle>Cadastrar Novo Fornecedor</DialogTitle>
                  <DialogDescription>Adicione um fornecedor à sua rede</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="nomeEmpresa">Nome da Empresa *</Label>
                    <Input
                      id="nomeEmpresa"
                      value={formData.nomeEmpresa}
                      onChange={(e) => setFormData({ ...formData, nomeEmpresa: e.target.value })}
                      placeholder="Ex: Vidraçaria Silva"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tipoServico">Tipo de Serviço *</Label>
                    <Select
                      value={formData.tipoServico}
                      onValueChange={(value: any) => setFormData({ ...formData, tipoServico: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vidracaria">Vidraçaria</SelectItem>
                        <SelectItem value="metalurgica">Metalúrgica</SelectItem>
                        <SelectItem value="marcenaria">Marcenaria</SelectItem>
                        <SelectItem value="moveis">Móveis</SelectItem>
                        <SelectItem value="persianas">Persianas</SelectItem>
                        <SelectItem value="piso_vinilico">Piso Vinílico</SelectItem>
                        <SelectItem value="iluminacao">Iluminação</SelectItem>
                        <SelectItem value="outros">Outros</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="descricao">Descrição</Label>
                    <Textarea
                      id="descricao"
                      value={formData.descricao}
                      onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                      placeholder="Descreva os serviços oferecidos..."
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="endereco">Endereço</Label>
                    <Input
                      id="endereco"
                      value={formData.endereco}
                      onChange={(e) => setFormData({ ...formData, endereco: e.target.value })}
                      placeholder="Ex: Rua Principal, 123"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="telefone">Telefone</Label>
                    <Input
                      id="telefone"
                      value={formData.telefone}
                      onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                      placeholder="Ex: (11) 3000-0000"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="whatsapp">WhatsApp</Label>
                    <Input
                      id="whatsapp"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      placeholder="Ex: (11) 99999-9999"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Ex: contato@empresa.com"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={createFornecedorMutation.isPending}>
                    Cadastrar
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && (!fornecedores || fornecedores.length === 0) && (
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h2 className="text-xl font-semibold mb-2">Nenhum fornecedor cadastrado</h2>
            <p className="text-muted-foreground mb-6">
              Comece adicionando fornecedores à sua rede
            </p>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-xl bg-accent text-foreground hover:bg-accent/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar Primeiro Fornecedor
                </Button>
              </DialogTrigger>
            </Dialog>
          </div>
        )}

        {/* Fornecedores Grid */}
        {!isLoading && fornecedores && fornecedores.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {fornecedores.map((fornecedor) => (
              <Card
                key={fornecedor.id}
                className="ios-shadow rounded-2xl border-border/50 hover:shadow-lg transition-all"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{fornecedor.nomeEmpresa}</CardTitle>
                      <CardDescription className="mt-1">
                        {fornecedor.descricao || "Sem descrição"}
                      </CardDescription>
                    </div>
                    <Badge
                      className={getTipoColor(fornecedor.tipoServico)}
                      variant="outline"
                    >
                      {getTipoLabel(fornecedor.tipoServico)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {fornecedor.endereco && (
                    <div className="flex items-start gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{fornecedor.endereco}</span>
                    </div>
                  )}
                  {(fornecedor.telefone || fornecedor.whatsapp) && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="h-4 w-4 flex-shrink-0" />
                      <span>{fornecedor.whatsapp || fornecedor.telefone}</span>
                    </div>
                  )}
                  <div className="pt-3 flex gap-2">
                    {fornecedor.whatsapp && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 rounded-xl"
                        asChild
                      >
                        <a
                          href={`https://wa.me/${fornecedor.whatsapp.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          WhatsApp
                        </a>
                      </Button>
                    )}
                    {fornecedor.telefone && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 rounded-xl"
                        asChild
                      >
                        <a href={`tel:${fornecedor.telefone}`}>
                          Ligar
                        </a>
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={() => handleDeleteFornecedor(fornecedor.id)}
                      disabled={deleteFornecedorMutation.isPending}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </PontoArqLayout>
  );
}
