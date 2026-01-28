import { useAuth } from "@/_core/hooks/useAuth";
import PontoArqLayout from "@/components/PontoArqLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Calendar as CalendarIcon, Plus, MapPin, Clock, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function Agenda() {
  const { user } = useAuth();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Get events for the next 30 days
  const startDate = new Date();
  startDate.setHours(0, 0, 0, 0);
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 30);
  endDate.setHours(23, 59, 59, 999);

  const { data: eventos, isLoading, refetch } = trpc.eventos.list.useQuery({
    startDate,
    endDate,
  });

  const { data: obras } = trpc.obras.list.useQuery();

  const [formData, setFormData] = useState({
    titulo: "",
    descricao: "",
    tipo: "reuniao" as "reuniao" | "visita" | "entrega" | "outros",
    dataInicio: "",
    dataFim: "",
    localizacao: "",
    obraId: undefined as number | undefined,
  });

  const createEventoMutation = trpc.eventos.create.useMutation({
    onSuccess: () => {
      toast.success("Evento criado com sucesso");
      setIsDialogOpen(false);
      setTimeout(() => refetch(), 500);
      setFormData({
        titulo: "",
        descricao: "",
        tipo: "reuniao",
        dataInicio: "",
        dataFim: "",
        localizacao: "",
        obraId: undefined,
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const deleteEventoMutation = trpc.eventos.delete.useMutation({
    onSuccess: () => {
      toast.success("Evento excluído com sucesso");
      refetch();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleDeleteEvento = (eventoId: number) => {
    if (confirm("Tem certeza que deseja excluir este evento?")) {
      deleteEventoMutation.mutate({ id: eventoId });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.titulo || !formData.dataInicio) {
      toast.error("Preencha os campos obrigatórios");
      return;
    }

    createEventoMutation.mutate({
      titulo: formData.titulo,
      descricao: formData.descricao || undefined,
      tipo: formData.tipo,
      dataInicio: new Date(formData.dataInicio),
      dataFim: formData.dataFim ? new Date(formData.dataFim) : undefined,
      localizacao: formData.localizacao || undefined,
      obraId: formData.obraId,
    });
  };

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case "reuniao":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "visita":
        return "bg-green-100 text-green-800 border-green-200";
      case "entrega":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "outros":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTipoLabel = (tipo: string) => {
    switch (tipo) {
      case "reuniao":
        return "Reunião";
      case "visita":
        return "Visita";
      case "entrega":
        return "Entrega";
      case "outros":
        return "Outros";
      default:
        return tipo;
    }
  };

  // Group events by date
  const eventosPorData: Record<string, typeof eventos> = {};
  eventos?.forEach((evento) => {
    const dateKey = new Date(evento.dataInicio).toLocaleDateString("pt-BR");
    if (!eventosPorData[dateKey]) {
      eventosPorData[dateKey] = [];
    }
    eventosPorData[dateKey].push(evento);
  });

  if (user?.role !== "arquiteto") {
    return (
      <PontoArqLayout>
        <div className="text-center py-12">
          <CalendarIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Acesso Restrito</h2>
          <p className="text-muted-foreground">Apenas arquitetos podem acessar a agenda.</p>
        </div>
      </PontoArqLayout>
    );
  }

  return (
    <PontoArqLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Agenda</h1>
            <p className="text-muted-foreground mt-1">
              Gerencie seus compromissos, reuniões e visitas de obra
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Novo Evento
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <form onSubmit={handleSubmit}>
                <DialogHeader>
                  <DialogTitle>Criar Novo Evento</DialogTitle>
                  <DialogDescription>Adicione um compromisso à sua agenda</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="titulo">Título *</Label>
                    <Input
                      id="titulo"
                      value={formData.titulo}
                      onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                      placeholder="Ex: Reunião com cliente"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tipo">Tipo</Label>
                    <Select
                      value={formData.tipo}
                      onValueChange={(value: any) => setFormData({ ...formData, tipo: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="reuniao">Reunião</SelectItem>
                        <SelectItem value="visita">Visita de Obra</SelectItem>
                        <SelectItem value="entrega">Entrega</SelectItem>
                        <SelectItem value="outros">Outros</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dataInicio">Data e Hora de Início *</Label>
                    <Input
                      id="dataInicio"
                      type="datetime-local"
                      value={formData.dataInicio}
                      onChange={(e) => setFormData({ ...formData, dataInicio: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dataFim">Data e Hora de Término</Label>
                    <Input
                      id="dataFim"
                      type="datetime-local"
                      value={formData.dataFim}
                      onChange={(e) => setFormData({ ...formData, dataFim: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="obra">Obra Relacionada</Label>
                    <Select
                      value={formData.obraId?.toString()}
                      onValueChange={(value) =>
                        setFormData({ ...formData, obraId: value && value !== "none" ? parseInt(value) : undefined })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione uma obra (opcional)" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Nenhuma</SelectItem>
                        {obras?.map((obra) => (
                          <SelectItem key={obra.id} value={obra.id.toString()}>
                            {obra.nome}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="localizacao">Localização</Label>
                    <Input
                      id="localizacao"
                      value={formData.localizacao}
                      onChange={(e) => setFormData({ ...formData, localizacao: e.target.value })}
                      placeholder="Ex: Escritório, Obra X"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="descricao">Descrição</Label>
                    <Textarea
                      id="descricao"
                      value={formData.descricao}
                      onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                      placeholder="Detalhes do evento..."
                      rows={3}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={createEventoMutation.isPending}>
                    Criar Evento
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : eventos && eventos.length > 0 ? (
          <div className="space-y-6">
            {Object.entries(eventosPorData).map(([data, eventosData]) => (
              <div key={data}>
                <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5 text-primary" />
                  {data}
                </h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {eventosData?.map((evento) => {
                    const obraRelacionada = obras?.find((o) => o.id === evento.obraId);
                    return (
                      <Card key={evento.id} className="hover:shadow-md transition-shadow">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <CardTitle className="text-base">{evento.titulo}</CardTitle>
                              <CardDescription className="mt-2 flex items-center gap-2">
                                <Clock className="h-3 w-3" />
                                {new Date(evento.dataInicio).toLocaleTimeString("pt-BR", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                                {evento.dataFim && (
                                  <>
                                    {" - "}
                                    {new Date(evento.dataFim).toLocaleTimeString("pt-BR", {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}
                                  </>
                                )}
                              </CardDescription>
                            </div>
                            <Badge variant="outline" className={getTipoColor(evento.tipo)}>
                              {getTipoLabel(evento.tipo)}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {evento.descricao && (
                            <p className="text-sm text-muted-foreground">{evento.descricao}</p>
                          )}
                          {evento.localizacao && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="h-4 w-4" />
                              {evento.localizacao}
                            </div>
                          )}
                          {obraRelacionada && (
                            <div className="flex items-center gap-2 text-sm">
                              <Badge variant="secondary">{obraRelacionada.nome}</Badge>
                            </div>
                          )}
                          <div className="pt-2 flex gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-700 hover:bg-red-50 ml-auto"
                              onClick={() => handleDeleteEvento(evento.id)}
                              disabled={deleteEventoMutation.isPending}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <CalendarIcon className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Nenhum evento agendado</h3>
            <p className="text-muted-foreground mb-6">
              Comece adicionando compromissos, reuniões e visitas à sua agenda.
            </p>
            <Button onClick={() => setIsDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Criar Primeiro Evento
            </Button>
          </Card>
        )}
      </div>
    </PontoArqLayout>
  );
}
