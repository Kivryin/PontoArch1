import { useAuth } from "@/_core/hooks/useAuth";
import PontoArqLayout from "@/components/PontoArqLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Bell, Check, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Link } from "wouter";

export default function Notificacoes() {
  const { data: notificacoes, isLoading, refetch } = trpc.notificacoes.list.useQuery();

  const markAsReadMutation = trpc.notificacoes.markAsRead.useMutation({
    onSuccess: () => {
      refetch();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleMarkAsRead = (id: number) => {
    markAsReadMutation.mutate({ id });
  };

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case "obra_atualizada":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "nova_mensagem":
        return "bg-green-100 text-green-800 border-green-200";
      case "fornecedor_status":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "evento_proximo":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTipoLabel = (tipo: string) => {
    switch (tipo) {
      case "obra_atualizada":
        return "Obra Atualizada";
      case "nova_mensagem":
        return "Nova Mensagem";
      case "fornecedor_status":
        return "Status Fornecedor";
      case "evento_proximo":
        return "Evento Próximo";
      default:
        return "Notificação";
    }
  };

  return (
    <PontoArqLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Notificações</h1>
          <p className="text-muted-foreground mt-1">
            Acompanhe atualizações e novidades das suas obras
          </p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-12 w-12 animate-spin text-muted-foreground" />
          </div>
        ) : notificacoes && notificacoes.length > 0 ? (
          <div className="space-y-3">
            {notificacoes.map((notificacao) => (
              <Card
                key={notificacao.id}
                className={`transition-all ${
                  notificacao.lida ? "opacity-60" : "border-l-4 border-l-primary"
                }`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className={getTipoColor(notificacao.tipo)}>
                          {getTipoLabel(notificacao.tipo)}
                        </Badge>
                        {!notificacao.lida && (
                          <Badge variant="default" className="bg-primary">
                            Nova
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-base">{notificacao.titulo}</CardTitle>
                      {notificacao.conteudo && (
                        <CardDescription className="mt-2">{notificacao.conteudo}</CardDescription>
                      )}
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(notificacao.createdAt).toLocaleString("pt-BR", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      {!notificacao.lida && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleMarkAsRead(notificacao.id)}
                          disabled={markAsReadMutation.isPending}
                        >
                          <Check className="h-4 w-4 mr-2" />
                          Marcar como lida
                        </Button>
                      )}
                      {notificacao.obraId && (
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/obras/${notificacao.obraId}`}>Ver Obra</Link>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <Bell className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Nenhuma notificação</h3>
            <p className="text-muted-foreground">
              Você está em dia! Não há notificações pendentes no momento.
            </p>
          </Card>
        )}
      </div>
    </PontoArqLayout>
  );
}
