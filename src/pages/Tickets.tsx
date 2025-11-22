import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import api from '@/lib/api';

const statusIcons: Record<string, any> = {
  open: Clock,
  in_progress: AlertCircle,
  resolved: CheckCircle,
};

const statusColors: Record<string, string> = {
  open: 'text-yellow-600',
  in_progress: 'text-blue-600',
  resolved: 'text-green-600',
};

export function Tickets() {
  const [statusFilter, setStatusFilter] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['tickets', statusFilter],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (statusFilter) params.append('status', statusFilter);
      const response = await api.get(`/v1/sac/tickets?${params}`);
      return response.data;
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">SAC - Atendimento</h1>
          <p className="text-muted-foreground">Gerencie tickets de atendimento</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <select
              className="rounded-md border px-3 py-2"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">Todos os status</option>
              <option value="open">Aberto</option>
              <option value="in_progress">Em andamento</option>
              <option value="resolved">Resolvido</option>
            </select>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">Carregando...</div>
          ) : (
            <div className="space-y-4">
              {data?.data?.map((ticket: any) => {
                const StatusIcon = statusIcons[ticket.status] || Clock;
                return (
                  <div
                    key={ticket.id}
                    className="flex items-start gap-4 rounded-lg border p-4 hover:bg-accent/50 transition-colors"
                  >
                    <StatusIcon className={`h-5 w-5 mt-1 ${statusColors[ticket.status]}`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">Ticket #{ticket.id}</h3>
                        <span className="text-xs text-muted-foreground">
                          {ticket.type}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Pedido: {ticket.orderId}
                      </p>
                      <p className="text-sm mt-2">{ticket.description}</p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(ticket.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      Ver detalhes
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
