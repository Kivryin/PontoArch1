import { useAuth } from "@/_core/hooks/useAuth";
import PontoArqLayout from "@/components/PontoArqLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { trpc } from "@/lib/trpc";
import { Building2, MapPin, Plus } from "lucide-react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";

export default function Obras() {
  const { user } = useAuth();
  const { data: obras, isLoading } = trpc.obras.list.useQuery();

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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Obras</h1>
            <p className="text-muted-foreground mt-1">
              {isArquiteto
                ? "Gerencie todos os seus projetos em andamento"
                : "Acompanhe as obras em que você está envolvido"}
            </p>
          </div>
          {isArquiteto && (
            <Link href="/obras/nova">
              <Button className="rounded-xl bg-accent text-foreground hover:bg-accent/90">
                <Plus className="mr-2 h-4 w-4" />
                Nova Obra
              </Button>
            </Link>
          )}
        </div>

        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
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
                <Card className="ios-shadow rounded-2xl border-border/50 hover:shadow-lg transition-all cursor-pointer overflow-hidden h-full group">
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
                        <MapPin className="h-3 w-3 flex-shrink-0" />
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
            <Building2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Nenhuma obra encontrada</h3>
            <p className="text-muted-foreground mb-6">
              {isArquiteto
                ? "Comece criando sua primeira obra para gerenciar projetos."
                : "Você ainda não está vinculado a nenhuma obra."}
            </p>
            {isArquiteto && (
              <Link href="/obras/nova">
                <Button size="lg">
                  <Plus className="mr-2 h-5 w-5" />
                  Criar Primeira Obra
                </Button>
              </Link>
            )}
          </Card>
        )}
      </div>
    </PontoArqLayout>
  );
}
