import { useAuth } from "@/_core/hooks/useAuth";
import PontoArqLayout from "@/components/PontoArqLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Circle,
  FileText,
  MessageSquare,
  Upload,
  Users,
  ArrowLeft,
  Edit,
  Trash2,
} from "lucide-react";
import { useParams, Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import ObraChat from "@/components/ObraChat";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ObraDetalhes() {
  const { user } = useAuth();
  const params = useParams();
  const obraId = parseInt(params.id as string);
  const [observacoes, setObservacoes] = useState("");
  const [isEditingObservacoes, setIsEditingObservacoes] = useState(false);
  const [isNovaEtapaOpen, setIsNovaEtapaOpen] = useState(false);
  const [novaEtapa, setNovaEtapa] = useState({ nome: "", descricao: "" });
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadTipo, setUploadTipo] = useState<string>("planta");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const { data: obra, isLoading, refetch } = trpc.obras.getById.useQuery({ id: obraId });
  const { data: etapas, refetch: refetchEtapas } = trpc.etapas.list.useQuery({ obraId });
  const { data: arquivos } = trpc.arquivos.list.useQuery({ obraId });
  const { data: fornecedores } = trpc.obras.getFornecedores.useQuery({ obraId });
  const { data: clientes } = trpc.obras.getClientes.useQuery({ obraId });
  const { data: mensagens } = trpc.mensagens.list.useQuery({ obraId });

  const updateObraMutation = trpc.obras.update.useMutation({
    onSuccess: () => {
      toast.success("Obra atualizada com sucesso");
      refetch();
      setIsEditingObservacoes(false);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const toggleEtapaMutation = trpc.etapas.toggle.useMutation({
    onSuccess: () => {
      toast.success("Etapa atualizada");
      refetchEtapas();
    },
  });

  const createEtapaMutation = trpc.etapas.create.useMutation({
    onSuccess: () => {
      toast.success("Etapa criada com sucesso");
      refetchEtapas();
      setIsNovaEtapaOpen(false);
      setNovaEtapa({ nome: "", descricao: "" });
    },
    onError: (error) => {
      toast.error(error.message || "Erro ao criar etapa");
    },
  });

  const deleteObraMutation = trpc.obras.delete.useMutation({
    onSuccess: () => {
      toast.success("Obra excluída com sucesso");
      window.location.href = "/";
    },
    onError: (error) => {
      toast.error(error.message || "Erro ao excluir obra");
    },
  });

  const handleUploadArquivo = async () => {
    if (!uploadFile) {
      toast.error("Selecione um arquivo");
      return;
    }

    try {
      // TODO: Implementar upload para S3
      toast.info("Upload de arquivos será implementado em breve");
      setIsUploadOpen(false);
      setUploadFile(null);
    } catch (error) {
      toast.error("Erro ao fazer upload");
    }
  };

  const isArquiteto = user?.role === "arquiteto";

  if (isLoading) {
    return (
      <PontoArqLayout>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </PontoArqLayout>
    );
  }

  if (!obra) {
    return (
      <PontoArqLayout>
        <div className="text-center py-12">
          <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Obra não encontrada</h2>
          <p className="text-muted-foreground mb-4">A obra que você está procurando não existe.</p>
          <Link href="/">
            <Button>Voltar ao Dashboard</Button>
          </Link>
        </div>
      </PontoArqLayout>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "planejamento":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "em_andamento":
        return "bg-green-100 text-green-800 border-green-200";
      case "pausada":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "concluida":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "planejamento":
        return "Planejamento";
      case "em_andamento":
        return "Em Andamento";
      case "pausada":
        return "Pausada";
      case "concluida":
        return "Concluída";
      default:
        return status;
    }
  };

  const handleSaveObservacoes = () => {
    updateObraMutation.mutate({
      id: obraId,
      observacoes,
    });
  };

  const handleToggleEtapa = (etapaId: number, concluida: boolean) => {
    toggleEtapaMutation.mutate({ id: etapaId, concluida });
  };

  const handleDeleteObra = () => {
    deleteObraMutation.mutate({ id: obraId });
  };

  return (
    <PontoArqLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-foreground">{obra.nome}</h1>
            {obra.endereco && (
              <p className="text-muted-foreground mt-1">{obra.endereco}</p>
            )}
          </div>
          <Badge className={getStatusColor(obra.status)} variant="outline">
            {getStatusLabel(obra.status)}
          </Badge>
          {isArquiteto && (
            <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="destructive" size="icon" className="rounded-xl">
                  <Trash2 className="h-5 w-5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="glass rounded-2xl">
                <DialogHeader>
                  <DialogTitle>Excluir Obra</DialogTitle>
                  <DialogDescription>
                    Tem certeza que deseja excluir esta obra? Esta ação não pode ser desfeita.
                    Todos os dados relacionados (etapas, arquivos, mensagens) serão permanentemente removidos.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setIsDeleteDialogOpen(false)}
                    className="rounded-xl"
                  >
                    Cancelar
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleDeleteObra}
                    disabled={deleteObraMutation.isPending}
                    className="rounded-xl"
                  >
                    {deleteObraMutation.isPending ? "Excluindo..." : "Excluir Obra"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Progress Card */}
        <Card>
          <CardHeader>
            <CardTitle>Progresso Geral</CardTitle>
            <CardDescription>Acompanhe o andamento da obra</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Conclusão</span>
                <span className="text-2xl font-bold">{obra.progresso}%</span>
              </div>
              <Progress value={obra.progresso} className="h-3" />
              {obra.dataInicio && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>
                    Início: {new Date(obra.dataInicio).toLocaleDateString("pt-BR")}
                  </span>
                  {obra.dataPrevisaoTermino && (
                    <>
                      <span>•</span>
                      <span>
                        Previsão: {new Date(obra.dataPrevisaoTermino).toLocaleDateString("pt-BR")}
                      </span>
                    </>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="visao-geral" className="space-y-4">
          <TabsList>
            <TabsTrigger value="visao-geral">Visão Geral</TabsTrigger>
            <TabsTrigger value="etapas">Etapas</TabsTrigger>
            <TabsTrigger value="arquivos">Arquivos</TabsTrigger>
            <TabsTrigger value="equipe">Equipe</TabsTrigger>
            <TabsTrigger value="chat">
              Chat
              {mensagens && mensagens.length > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {mensagens.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Visão Geral */}
          <TabsContent value="visao-geral" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Observações</CardTitle>
                  <CardDescription>Anotações e informações importantes da obra</CardDescription>
                </div>
                {isArquiteto && !isEditingObservacoes && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setObservacoes(obra.observacoes || "");
                      setIsEditingObservacoes(true);
                    }}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Editar
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {isEditingObservacoes ? (
                  <div className="space-y-4">
                    <Textarea
                      value={observacoes}
                      onChange={(e) => setObservacoes(e.target.value)}
                      rows={6}
                      placeholder="Digite as observações da obra..."
                    />
                    <div className="flex gap-2">
                      <Button onClick={handleSaveObservacoes} disabled={updateObraMutation.isPending}>
                        Salvar
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setIsEditingObservacoes(false)}
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {obra.observacoes || "Nenhuma observação registrada."}
                  </p>
                )}
              </CardContent>
            </Card>

            {obra.descricao && (
              <Card>
                <CardHeader>
                  <CardTitle>Descrição</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{obra.descricao}</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Etapas */}
          <TabsContent value="etapas" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Etapas do Projeto</CardTitle>
                  <CardDescription>
                    {etapas?.filter((e) => e.concluida).length || 0} de {etapas?.length || 0} concluídas
                  </CardDescription>
                </div>
                {isArquiteto && (
                  <Dialog open={isNovaEtapaOpen} onOpenChange={setIsNovaEtapaOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" className="rounded-xl">
                        <Upload className="h-4 w-4 mr-2" />
                        Nova Etapa
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="glass rounded-2xl">
                      <DialogHeader>
                        <DialogTitle>Nova Etapa</DialogTitle>
                        <DialogDescription>
                          Adicione uma nova etapa ao projeto
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="etapa-nome">Nome da Etapa *</Label>
                          <Input
                            id="etapa-nome"
                            value={novaEtapa.nome}
                            onChange={(e) => setNovaEtapa({ ...novaEtapa, nome: e.target.value })}
                            placeholder="Ex: Fundação"
                            className="rounded-xl"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="etapa-descricao">Descrição</Label>
                          <Textarea
                            id="etapa-descricao"
                            value={novaEtapa.descricao}
                            onChange={(e) => setNovaEtapa({ ...novaEtapa, descricao: e.target.value })}
                            placeholder="Descreva a etapa..."
                            rows={3}
                            className="rounded-xl"
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button
                          variant="outline"
                          onClick={() => setIsNovaEtapaOpen(false)}
                          className="rounded-xl"
                        >
                          Cancelar
                        </Button>
                        <Button
                          onClick={() => {
                            if (!novaEtapa.nome.trim()) {
                              toast.error("Nome da etapa é obrigatório");
                              return;
                            }
                            createEtapaMutation.mutate({
                              obraId,
                              nome: novaEtapa.nome.trim(),
                              ordem: (etapas?.length || 0) + 1,
                              descricao: novaEtapa.descricao.trim() || undefined,
                            });
                          }}
                          disabled={createEtapaMutation.isPending}
                          className="rounded-xl bg-accent text-foreground hover:bg-accent/90"
                        >
                          {createEtapaMutation.isPending ? "Criando..." : "Criar Etapa"}
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                )}
              </CardHeader>
              <CardContent>
                {etapas && etapas.length > 0 ? (
                  <div className="space-y-3">
                    {etapas.map((etapa) => (
                      <div
                        key={etapa.id}
                        className="flex items-start gap-3 p-3 border border-border rounded-lg hover:bg-accent transition-colors"
                      >
                        <button
                          onClick={() =>
                            isArquiteto && handleToggleEtapa(etapa.id, !etapa.concluida)
                          }
                          disabled={!isArquiteto}
                          className="mt-0.5"
                        >
                          {etapa.concluida ? (
                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                          ) : (
                            <Circle className="h-5 w-5 text-muted-foreground" />
                          )}
                        </button>
                        <div className="flex-1">
                          <h4 className={`font-medium ${etapa.concluida ? "line-through text-muted-foreground" : ""}`}>
                            {etapa.nome}
                          </h4>
                          {etapa.descricao && (
                            <p className="text-sm text-muted-foreground mt-1">{etapa.descricao}</p>
                          )}
                          {etapa.dataConclusao && (
                            <p className="text-xs text-muted-foreground mt-1">
                              Concluída em {new Date(etapa.dataConclusao).toLocaleDateString("pt-BR")}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Circle className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>Nenhuma etapa cadastrada</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Arquivos */}
          <TabsContent value="arquivos" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Arquivos do Projeto</CardTitle>
                  <CardDescription>Plantas, renders, PDFs e documentos</CardDescription>
                </div>
                <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="rounded-xl">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="glass rounded-2xl">
                    <DialogHeader>
                      <DialogTitle>Upload de Arquivo</DialogTitle>
                      <DialogDescription>
                        Envie plantas, renders, PDFs ou outros documentos
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="arquivo-tipo">Tipo de Arquivo</Label>
                        <Select value={uploadTipo} onValueChange={setUploadTipo}>
                          <SelectTrigger id="arquivo-tipo" className="rounded-xl">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="rounded-xl">
                            <SelectItem value="planta">Planta</SelectItem>
                            <SelectItem value="render">Render</SelectItem>
                            <SelectItem value="pdf">PDF</SelectItem>
                            <SelectItem value="foto">Foto</SelectItem>
                            <SelectItem value="outros">Outros</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="arquivo-file">Arquivo</Label>
                        <Input
                          id="arquivo-file"
                          type="file"
                          onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                          className="rounded-xl"
                        />
                        {uploadFile && (
                          <p className="text-sm text-muted-foreground">
                            {uploadFile.name} ({(uploadFile.size / 1024 / 1024).toFixed(2)} MB)
                          </p>
                        )}
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        variant="outline"
                        onClick={() => setIsUploadOpen(false)}
                        className="rounded-xl"
                      >
                        Cancelar
                      </Button>
                      <Button
                        onClick={handleUploadArquivo}
                        className="rounded-xl bg-accent text-foreground hover:bg-accent/90"
                      >
                        Fazer Upload
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                {arquivos && arquivos.length > 0 ? (
                  <div className="grid gap-3 md:grid-cols-2">
                    {arquivos.map((arquivo) => (
                      <div
                        key={arquivo.id}
                        className="flex items-center gap-3 p-3 border border-border rounded-lg hover:bg-accent transition-colors"
                      >
                        <FileText className="h-8 w-8 text-primary" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium truncate">{arquivo.nome}</h4>
                          <p className="text-xs text-muted-foreground capitalize">
                            {arquivo.tipo} • {new Date(arquivo.createdAt).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <a href={arquivo.url} target="_blank" rel="noopener noreferrer">
                            Ver
                          </a>
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>Nenhum arquivo enviado</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Equipe */}
          <TabsContent value="equipe" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Fornecedores</CardTitle>
                  <CardDescription>Profissionais vinculados a esta obra</CardDescription>
                </div>
                {isArquiteto && (
                  <Button size="sm">
                    <Users className="h-4 w-4 mr-2" />
                    Adicionar
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {fornecedores && fornecedores.length > 0 ? (
                  <div className="space-y-3">
                    {fornecedores.map((fornecedor) => (
                      <div
                        key={fornecedor.id}
                        className="flex items-center justify-between p-3 border border-border rounded-lg"
                      >
                        <div>
                          <h4 className="font-medium">{fornecedor.nomeEmpresa}</h4>
                          <p className="text-sm text-muted-foreground capitalize">
                            {fornecedor.tipoServico.replace("_", " ")}
                            {fornecedor.funcao && ` • ${fornecedor.funcao}`}
                          </p>
                        </div>
                        <Badge variant="outline" className="capitalize">
                          {fornecedor.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>Nenhum fornecedor vinculado</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Clientes</CardTitle>
                <CardDescription>Proprietários da obra</CardDescription>
              </CardHeader>
              <CardContent>
                {clientes && clientes.length > 0 ? (
                  <div className="space-y-3">
                    {clientes.map((cliente) => (
                      <div
                        key={cliente.id}
                        className="flex items-center gap-3 p-3 border border-border rounded-lg"
                      >
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-medium text-primary">
                            {cliente.name?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-medium">{cliente.name}</h4>
                          {cliente.email && (
                            <p className="text-sm text-muted-foreground">{cliente.email}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>Nenhum cliente vinculado</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Chat */}
          <TabsContent value="chat">
            <ObraChat obraId={obraId} />
          </TabsContent>
        </Tabs>
      </div>
    </PontoArqLayout>
  );
}
