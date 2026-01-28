import { useAuth } from "@/_core/hooks/useAuth";
import PontoArqLayout from "@/components/PontoArqLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { trpc } from "@/lib/trpc";
import { Building2, Calendar, MapPin, Plus, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const { user } = useAuth();
  const { data: obras, isLoading } = trpc.obras.list.useQuery();
  const { data: eventos } = trpc.eventos.list.useQuery(
    {
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Next 7 days
    },
    {
      enabled: user?.role === "arquiteto",
    }
  );

  const isArquiteto = user?.role === "arquiteto";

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

  return (
    <PontoArqLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Bem-vindo, {user?.name?.split(" ")[0] || "Usuário"}!
            </h1>
            <p className="text-muted-foreground mt-1">
              {isArquiteto
                ? "Gerencie suas obras e acompanhe o progresso de cada projeto."
                : user?.role === "fornecedor"
                ? "Acompanhe as obras em que você está envolvido."
                : "Acompanhe o andamento da sua obra."}
            </p>
          </div>
          {isArquiteto && (
            <Link href="/obras/nova">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nova Obra
              </Button>
            </Link>
          )}
        </div>

        {/* Stats Cards - Only for Arquiteto */}
        {isArquiteto && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total de Obras</CardTitle>
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{obras?.length || 0}</div>
                <p className="text-xs text-muted-foreground">Projetos ativos</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Em Andamento</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {obras?.filter((o) => o.status === "em_andamento").length || 0}
                </div>
                <p className="text-xs text-muted-foreground">Obras ativas</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Próximos Eventos</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{eventos?.length || 0}</div>
                <p className="text-xs text-muted-foreground">Nos próximos 7 dias</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Progresso Médio</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {obras && obras.length > 0
                    ? Math.round(obras.reduce((acc, o) => acc + o.progresso, 0) / obras.length)
                    : 0}
                  %
                </div>
                <p className="text-xs text-muted-foreground">Média geral</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Obras Grid */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            {isArquiteto ? "Minhas Obras" : user?.role === "fornecedor" ? "Obras Vinculadas" : "Sua Obra"}
          </h2>

          {isLoading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-muted rounded-t-lg"></div>
                  <CardHeader>
                    <div className="h-6 bg-muted rounded w-3/4"></div>
                    <div className="h-4 bg-muted rounded w-1/2 mt-2"></div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : obras && obras.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {obras.map((obra) => (
                <Link key={obra.id} href={`/obras/${obra.id}`}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer overflow-hidden">
                    <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center relative">
                      {obra.imagemCapa ? (
                        <img
                          src={obra.imagemCapa}
                          alt={obra.nome}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Building2 className="h-16 w-16 text-primary/40" />
                      )}
                      <Badge
                        className={`absolute top-3 right-3 ${getStatusColor(obra.status)}`}
                        variant="outline"
                      >
                        {getStatusLabel(obra.status)}
                      </Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="line-clamp-1">{obra.nome}</CardTitle>
                      {obra.endereco && (
                        <CardDescription className="flex items-center gap-1 line-clamp-1">
                          <MapPin className="h-3 w-3" />
                          {obra.endereco}
                        </CardDescription>
                      )}
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progresso</span>
                          <span className="font-medium">{obra.progresso}%</span>
                        </div>
                        <Progress value={obra.progresso} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Nenhuma obra encontrada</h3>
              <p className="text-muted-foreground mb-4">
                {isArquiteto
                  ? "Comece criando sua primeira obra para gerenciar projetos."
                  : "Você ainda não está vinculado a nenhuma obra."}
              </p>
              {isArquiteto && (
                <Link href="/obras/nova">
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Criar Primeira Obra
                  </Button>
                </Link>
              )}
            </Card>
          )}
        </div>

        {/* Próximos Eventos - Only for Arquiteto */}
        {isArquiteto && eventos && eventos.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Próximos Eventos</h2>
              <Link href="/agenda">
                <Button variant="outline" size="sm">
                  Ver Agenda Completa
                </Button>
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {eventos.slice(0, 4).map((evento) => (
                <Card key={evento.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-base">{evento.titulo}</CardTitle>
                        <CardDescription className="mt-1">
                          {new Date(evento.dataInicio).toLocaleDateString("pt-BR", {
                            day: "numeric",
                            month: "long",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="capitalize">
                        {evento.tipo}
                      </Badge>
                    </div>
                  </CardHeader>
                  {evento.descricao && (
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-2">{evento.descricao}</p>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </PontoArqLayout>
  );
}
