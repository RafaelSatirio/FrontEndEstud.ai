import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { Switch } from './ui/switch';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { 
  Users, BookOpen, MessageSquare, TrendingUp, Download, Settings, AlertCircle, 
  Edit, Trash2, Ban, Eye, Search, Filter, Bell, Shield, FileText, 
  Building2, UserCheck, UserX, Activity, Flag, Mail, Clock, Lock,
  CheckCircle, XCircle, AlertTriangle, MoreVertical, Plus, Send
} from 'lucide-react';

export function AdminDashboard() {
  const [activeSubTab, setActiveSubTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const kpis = [
    {
      title: 'Usuários Ativos',
      value: '2,847',
      change: '+12.5%',
      icon: Users,
      trend: 'up'
    },
    {
      title: 'Dúvidas Respondidas',
      value: '1,254',
      change: '+8.3%',
      icon: MessageSquare,
      trend: 'up'
    },
    {
      title: 'Grupos Ativos',
      value: '23',
      change: '+15.2%',
      icon: BookOpen,
      trend: 'up'
    },
    {
      title: 'Taxa de Engajamento',
      value: '68%',
      change: '+4.1%',
      icon: TrendingUp,
      trend: 'up'
    }
  ];

  const monthlyData = [
    { month: 'Jan', usuarios: 1200, grupos: 15, duvidas: 800 },
    { month: 'Fev', usuarios: 1350, grupos: 18, duvidas: 920 },
    { month: 'Mar', usuarios: 1480, grupos: 20, duvidas: 1050 },
    { month: 'Abr', usuarios: 1620, grupos: 22, duvidas: 1180 },
    { month: 'Mai', usuarios: 1850, grupos: 25, duvidas: 1320 },
    { month: 'Jun', usuarios: 2100, grupos: 28, duvidas: 1450 },
    { month: 'Jul', usuarios: 2350, grupos: 30, duvidas: 1580 },
    { month: 'Ago', usuarios: 2600, grupos: 32, duvidas: 1720 },
    { month: 'Set', usuarios: 2847, grupos: 23, duvidas: 1254 }
  ];

  const mockUsers = [
    { id: 1, name: 'João Silva', email: 'joao@email.com', type: 'Estudante', status: 'Ativo', joinDate: '2024-01-15', posts: 23, groups: 3, lastActive: '2 min atrás' },
    { id: 2, name: 'Maria Santos', email: 'maria@email.com', type: 'Estudante', status: 'Ativo', joinDate: '2024-02-20', posts: 45, groups: 5, lastActive: '1 hora atrás' },
    { id: 3, name: 'Tech Corp', email: 'contact@techcorp.com', type: 'Empresa', status: 'Ativo', joinDate: '2024-03-01', posts: 12, groups: 0, lastActive: '3 horas atrás' },
    { id: 4, name: 'Pedro Costa', email: 'pedro@email.com', type: 'Estudante', status: 'Suspenso', joinDate: '2024-01-30', posts: 8, groups: 2, lastActive: '1 dia atrás' },
    { id: 5, name: 'Inovação LTDA', email: 'rh@inovacao.com', type: 'Empresa', status: 'Ativo', joinDate: '2024-03-15', posts: 6, groups: 0, lastActive: '5 horas atrás' }
  ];

  const mockPosts = [
    { id: 1, author: 'João Silva', content: 'Alguém pode me ajudar com algoritmos?', type: 'Pergunta', status: 'Aprovado', reports: 0, date: '2024-09-24' },
    { id: 2, author: 'Maria Santos', content: 'Compartilhando material de estudo sobre React', type: 'Compartilhamento', status: 'Pendente', reports: 0, date: '2024-09-24' },
    { id: 3, author: 'Pedro Costa', content: 'Conteúdo ofensivo removido', type: 'Texto', status: 'Removido', reports: 3, date: '2024-09-23' },
  ];

  const mockGroups = [
    { id: 1, name: 'Programação Iniciantes', members: 45, admin: 'João Silva', created: '2024-01-15', active: true, posts: 234 },
    { id: 2, name: 'Matemática Avançada', members: 32, admin: 'Maria Santos', created: '2024-02-01', active: true, posts: 156 },
    { id: 3, name: 'Design UI/UX', members: 28, admin: 'Ana Lima', created: '2024-02-15', active: false, posts: 89 },
  ];

  const mockNotifications = [
    { id: 1, title: 'Manutenção programada', message: 'Sistema ficará offline das 2h às 4h', type: 'Sistema', scheduled: '2024-09-25 02:00' },
    { id: 2, title: 'Novas funcionalidades', message: 'Confira as novidades da versão 2.1', type: 'Atualização', scheduled: 'Agora' },
  ];

  const mockTickets = [
    { id: 1, user: 'João Silva', subject: 'Problema no login', status: 'Aberto', priority: 'Alta', created: '2024-09-24', messages: 3 },
    { id: 2, user: 'Maria Santos', subject: 'Dúvida sobre grupos', status: 'Em andamento', priority: 'Média', created: '2024-09-23', messages: 1 },
    { id: 3, user: 'Pedro Costa', subject: 'Sugestão de melhoria', status: 'Fechado', priority: 'Baixa', created: '2024-09-22', messages: 5 },
  ];

  const filteredUsers = mockUsers.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  ).filter(user => selectedFilter === 'all' || user.type === selectedFilter);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl">Dashboard Administrativo</h1>
          <p className="text-muted-foreground">Controle total da plataforma educacional</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar Relatório
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Configurações
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{kpi.title}</p>
                  <h3 className="text-2xl font-semibold mt-2">{kpi.value}</h3>
                  <p className={`text-sm mt-1 ${kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {kpi.change} vs. mês anterior
                  </p>
                </div>
                <div className="p-2 bg-primary/10 rounded-lg">
                  <kpi.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={activeSubTab} onValueChange={setActiveSubTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-8 lg:w-auto">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="users">Usuários</TabsTrigger>
          <TabsTrigger value="content">Conteúdo</TabsTrigger>
          <TabsTrigger value="groups">Grupos</TabsTrigger>
          <TabsTrigger value="analytics">Análises</TabsTrigger>
          <TabsTrigger value="notifications">Notificações</TabsTrigger>
          <TabsTrigger value="security">Segurança</TabsTrigger>
          <TabsTrigger value="support">Suporte</TabsTrigger>
        </TabsList>

        {/* Visão Geral */}
        <TabsContent value="overview" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Crescimento Mensal</CardTitle>
              <CardDescription>Evolução de usuários, grupos e dúvidas ao longo do tempo</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Line type="monotone" dataKey="usuarios" stroke="#8884d8" strokeWidth={2} />
                  <Line type="monotone" dataKey="grupos" stroke="#82ca9d" strokeWidth={2} />
                  <Line type="monotone" dataKey="duvidas" stroke="#ffc658" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Atividade Recente</CardTitle>
              <CardDescription>Últimas ações na plataforma</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 rounded-lg border">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <UserCheck className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Novo usuário cadastrado</p>
                    <p className="text-xs text-muted-foreground">Ana Silva - Estudante</p>
                  </div>
                  <p className="text-xs text-muted-foreground">5 min atrás</p>
                </div>
                <div className="flex items-center gap-4 p-3 rounded-lg border">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Users className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Grupo de estudo criado</p>
                    <p className="text-xs text-muted-foreground">JavaScript Básico</p>
                  </div>
                  <p className="text-xs text-muted-foreground">12 min atrás</p>
                </div>
                <div className="flex items-center gap-4 p-3 rounded-lg border">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <Flag className="h-4 w-4 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Conteúdo denunciado</p>
                    <p className="text-xs text-muted-foreground">Post #1234 - Moderação pendente</p>
                  </div>
                  <p className="text-xs text-muted-foreground">18 min atrás</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Gestão de Usuários */}
        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Gestão de Usuários</CardTitle>
                  <CardDescription>Gerencie perfis de estudantes e empresas</CardDescription>
                </div>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Buscar usuários..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9 w-64"
                    />
                  </div>
                  <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Filtrar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="Estudante">Estudantes</SelectItem>
                      <SelectItem value="Empresa">Empresas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuário</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Atividade</TableHead>
                    <TableHead>Estatísticas</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={`https://images.unsplash.com/photo-150700321116${user.id}?w=150&h=150&fit=crop&crop=face`} />
                            <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.type === 'Empresa' ? 'default' : 'secondary'}>
                          {user.type === 'Empresa' ? (
                            <><Building2 className="h-3 w-3 mr-1" /> {user.type}</>
                          ) : (
                            <><Users className="h-3 w-3 mr-1" /> {user.type}</>
                          )}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.status === 'Ativo' ? 'default' : 'destructive'}>
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Activity className="h-3 w-3" />
                          {user.lastActive}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <p>{user.posts} posts</p>
                          <p className="text-muted-foreground">{user.groups} grupos</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Detalhes do Usuário</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <label className="text-sm font-medium">Nome</label>
                                    <Input value={user.name} readOnly />
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium">Email</label>
                                    <Input value={user.email} readOnly />
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium">Data de Cadastro</label>
                                    <Input value={user.joinDate} readOnly />
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium">Tipo</label>
                                    <Input value={user.type} readOnly />
                                  </div>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Histórico de Atividades</label>
                                  <div className="mt-2 space-y-2 max-h-40 overflow-y-auto">
                                    <div className="text-sm p-2 bg-muted rounded">
                                      <p>Login realizado - Hoje às 14:30</p>
                                    </div>
                                    <div className="text-sm p-2 bg-muted rounded">
                                      <p>Post criado no grupo "Programação" - Ontem às 16:45</p>
                                    </div>
                                    <div className="text-sm p-2 bg-muted rounded">
                                      <p>Comentário em post - 2 dias atrás</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <Ban className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Suspender Usuário</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Tem certeza que deseja suspender {user.name}? Esta ação pode ser revertida.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                <AlertDialogAction>Suspender</AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Moderação de Conteúdo */}
        <TabsContent value="content" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Moderação de Conteúdo</CardTitle>
              <CardDescription>Gerencie posts, comentários e denúncias</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Autor</TableHead>
                    <TableHead>Conteúdo</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Denúncias</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockPosts.map((post) => (
                    <TableRow key={post.id}>
                      <TableCell>{post.author}</TableCell>
                      <TableCell className="max-w-64 truncate">{post.content}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{post.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          post.status === 'Aprovado' ? 'default' : 
                          post.status === 'Pendente' ? 'secondary' : 'destructive'
                        }>
                          {post.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {post.reports > 0 ? (
                          <Badge variant="destructive">{post.reports}</Badge>
                        ) : (
                          <span className="text-muted-foreground">0</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <XCircle className="h-4 w-4 text-red-600" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Controle de Grupos */}
        <TabsContent value="groups" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Controle de Grupos</CardTitle>
                  <CardDescription>Gerencie grupos de estudo e comunidades</CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Criar Grupo
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome do Grupo</TableHead>
                    <TableHead>Administrador</TableHead>
                    <TableHead>Membros</TableHead>
                    <TableHead>Posts</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockGroups.map((group) => (
                    <TableRow key={group.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{group.name}</p>
                          <p className="text-sm text-muted-foreground">Criado em {group.created}</p>
                        </div>
                      </TableCell>
                      <TableCell>{group.admin}</TableCell>
                      <TableCell>{group.members}</TableCell>
                      <TableCell>{group.posts}</TableCell>
                      <TableCell>
                        <Badge variant={group.active ? 'default' : 'secondary'}>
                          {group.active ? 'Ativo' : 'Inativo'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Análises de Engajamento */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Engajamento por Período</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData.slice(-7)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Bar dataKey="usuarios" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Relatórios de Participação</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 border rounded">
                    <div>
                      <p className="font-medium">Usuários mais ativos</p>
                      <p className="text-sm text-muted-foreground">Top 10 da semana</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded">
                    <div>
                      <p className="font-medium">Grupos mais engajados</p>
                      <p className="text-sm text-muted-foreground">Por número de posts</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded">
                    <div>
                      <p className="font-medium">Tempo médio online</p>
                      <p className="text-sm text-muted-foreground">Por categoria de usuário</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Sistema de Notificações */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Sistema de Notificações</CardTitle>
                  <CardDescription>Envie avisos e atualizações para usuários</CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Nova Notificação
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Criar Notificação</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium">Título</label>
                        <Input placeholder="Título da notificação" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Mensagem</label>
                        <Textarea placeholder="Conteúdo da notificação" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Destinatários</label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Todos os usuários</SelectItem>
                            <SelectItem value="students">Apenas estudantes</SelectItem>
                            <SelectItem value="companies">Apenas empresas</SelectItem>
                            <SelectItem value="group">Grupo específico</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex gap-2">
                        <Button>
                          <Send className="h-4 w-4 mr-2" />
                          Enviar Agora
                        </Button>
                        <Button variant="outline">
                          <Clock className="h-4 w-4 mr-2" />
                          Agendar
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockNotifications.map((notification) => (
                  <div key={notification.id} className="flex items-center justify-between p-4 border rounded">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Bell className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">{notification.title}</p>
                        <p className="text-sm text-muted-foreground">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {notification.type} • {notification.scheduled}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Segurança e Privacidade */}
        <TabsContent value="security" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Logs de Acesso</CardTitle>
                <CardDescription>Monitoramento de atividades administrativas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 border rounded">
                    <Shield className="h-4 w-4 text-green-600" />
                    <div className="flex-1">
                      <p className="font-medium text-sm">Login administrativo</p>
                      <p className="text-xs text-muted-foreground">Admin: João Silva • IP: 192.168.1.1</p>
                    </div>
                    <p className="text-xs text-muted-foreground">10:30</p>
                  </div>
                  <div className="flex items-center gap-3 p-3 border rounded">
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    <div className="flex-1">
                      <p className="font-medium text-sm">Usuário suspenso</p>
                      <p className="text-xs text-muted-foreground">Admin: Maria Santos • Usuário: Pedro Costa</p>
                    </div>
                    <p className="text-xs text-muted-foreground">09:15</p>
                  </div>
                  <div className="flex items-center gap-3 p-3 border rounded">
                    <Lock className="h-4 w-4 text-blue-600" />
                    <div className="flex-1">
                      <p className="font-medium text-sm">Configuração alterada</p>
                      <p className="text-xs text-muted-foreground">Admin: João Silva • Política de privacidade</p>
                    </div>
                    <p className="text-xs text-muted-foreground">08:45</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Conformidade LGPD</CardTitle>
                <CardDescription>Controle de dados e privacidade</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Política de privacidade atualizada</span>
                    <Badge variant="default">Ativo</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Termos de uso vigentes</span>
                    <Badge variant="default">Ativo</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Consentimento de cookies</span>
                    <Badge variant="default">Implementado</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Retenção de dados</span>
                    <Badge variant="secondary">24 meses</Badge>
                  </div>
                  <Button variant="outline" className="w-full">
                    <FileText className="h-4 w-4 mr-2" />
                    Gerar Relatório LGPD
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Suporte e Atendimento */}
        <TabsContent value="support" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Central de Suporte</CardTitle>
              <CardDescription>Gerencie tickets e atendimento aos usuários</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuário</TableHead>
                    <TableHead>Assunto</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Prioridade</TableHead>
                    <TableHead>Criado</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockTickets.map((ticket) => (
                    <TableRow key={ticket.id}>
                      <TableCell>{ticket.user}</TableCell>
                      <TableCell>{ticket.subject}</TableCell>
                      <TableCell>
                        <Badge variant={
                          ticket.status === 'Aberto' ? 'destructive' : 
                          ticket.status === 'Em andamento' ? 'secondary' : 'default'
                        }>
                          {ticket.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          ticket.priority === 'Alta' ? 'destructive' : 
                          ticket.priority === 'Média' ? 'secondary' : 'outline'
                        }>
                          {ticket.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>{ticket.created}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <Mail className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Ticket #{ticket.id} - {ticket.subject}</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="p-3 bg-muted rounded">
                                  <p className="font-medium">{ticket.user}</p>
                                  <p className="text-sm text-muted-foreground">{ticket.created}</p>
                                  <p className="mt-2">Descrição do problema...</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Resposta</label>
                                  <Textarea placeholder="Digite sua resposta..." />
                                </div>
                                <div className="flex gap-2">
                                  <Button>Responder</Button>
                                  <Button variant="outline">Fechar Ticket</Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}