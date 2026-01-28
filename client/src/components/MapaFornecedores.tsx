import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Phone, Mail } from 'lucide-react';

// Fix default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface Fornecedor {
  id: number;
  nome: string;
  tipoServico: string;
  localizacao: string;
  latitude?: number;
  longitude?: number;
  telefone?: string;
  email?: string;
}

interface MapaFornecedoresProps {
  fornecedores: Fornecedor[];
  onSelectFornecedor?: (fornecedor: Fornecedor) => void;
}

const getTipoColor = (tipo: string): string => {
  const cores: Record<string, string> = {
    vidracaria: 'bg-blue-100 text-blue-800',
    marcenaria: 'bg-amber-100 text-amber-800',
    metalurgica: 'bg-gray-100 text-gray-800',
    pintura: 'bg-red-100 text-red-800',
    encanamento: 'bg-cyan-100 text-cyan-800',
    eletrica: 'bg-yellow-100 text-yellow-800',
    alvenaria: 'bg-orange-100 text-orange-800',
    outros: 'bg-purple-100 text-purple-800',
  };
  return cores[tipo.toLowerCase()] || 'bg-gray-100 text-gray-800';
};

export default function MapaFornecedores({ fornecedores, onSelectFornecedor }: MapaFornecedoresProps) {
  const [selectedFornecedor, setSelectedFornecedor] = useState<Fornecedor | null>(null);

  // Default center (São Paulo, Brazil)
  const defaultCenter: [number, number] = [-23.5505, -46.6333];

  // Filter fornecedores with coordinates
  const fornecedoresComCoordenadas = fornecedores.filter(f => f.latitude && f.longitude);

  // Calculate bounds if there are fornecedores with coordinates
  const bounds = fornecedoresComCoordenadas.length > 0
    ? fornecedoresComCoordenadas.map(f => [f.latitude!, f.longitude!] as [number, number])
    : [];

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Mapa de Fornecedores
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg overflow-hidden border border-gray-200" style={{ height: '500px' }}>
            <MapContainer
              center={defaultCenter}
              zoom={12}
              style={{ height: '100%', width: '100%' }}
              bounds={bounds.length > 0 ? bounds : undefined}
              boundsOptions={{ padding: [50, 50] }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              {fornecedoresComCoordenadas.map(fornecedor => (
                <Marker
                  key={fornecedor.id}
                  position={[fornecedor.latitude!, fornecedor.longitude!]}
                  eventHandlers={{
                    click: () => {
                      setSelectedFornecedor(fornecedor);
                      onSelectFornecedor?.(fornecedor);
                    },
                  }}
                >
                  <Popup>
                    <div className="w-48">
                      <h3 className="font-semibold text-sm">{fornecedor.nome}</h3>
                      <Badge className={`mt-2 ${getTipoColor(fornecedor.tipoServico)}`}>
                        {fornecedor.tipoServico}
                      </Badge>
                      {fornecedor.telefone && (
                        <div className="mt-2 flex items-center gap-2 text-xs">
                          <Phone className="h-3 w-3" />
                          {fornecedor.telefone}
                        </div>
                      )}
                      {fornecedor.email && (
                        <div className="mt-1 flex items-center gap-2 text-xs">
                          <Mail className="h-3 w-3" />
                          {fornecedor.email}
                        </div>
                      )}
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </CardContent>
      </Card>

      {selectedFornecedor && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-lg">{selectedFornecedor.nome}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Badge className={getTipoColor(selectedFornecedor.tipoServico)}>
                {selectedFornecedor.tipoServico}
              </Badge>
            </div>
            {selectedFornecedor.localizacao && (
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span className="text-sm">{selectedFornecedor.localizacao}</span>
              </div>
            )}
            {selectedFornecedor.telefone && (
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span className="text-sm">{selectedFornecedor.telefone}</span>
              </div>
            )}
            {selectedFornecedor.email && (
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span className="text-sm">{selectedFornecedor.email}</span>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {fornecedoresComCoordenadas.length === 0 && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="pt-6">
            <p className="text-sm text-yellow-800">
              Nenhum fornecedor com coordenadas de localização cadastradas. Adicione latitude e longitude aos fornecedores para visualizá-los no mapa.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
