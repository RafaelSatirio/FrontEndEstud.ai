import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Search, Filter, Eye, Edit, Ban, UserCheck, UserX, Activity, 
  Users, Building2, Mail, Phone, MapPin, Calendar, Briefcase,
  TrendingUp, Star, MessageCircle, Flag, Shield, Trash2
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  type: 'Estudante' | 'Empresa';
  status: 'Ativo' | 'Suspenso' | 'Banido';
  joinDate: string;
  lastActive: string;
  avatar: string;
  stats: {
    posts: number;
    groups: number;
    followers?: number;
    jobPosts?: number;
    candidates?: number;
  };
  location: string;
  verified: boolean;
  reports: number;
}

export function AdminUserManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const mockUsers: User[] = [
    {
      id: '1',
      name: 'João Silva',
      email: 'joao@email.com',
      type: 'Estudante',
      status: 'Ativo',
      joinDate: '2024-01-15',
      lastActive: '2 min atrás',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      stats: { posts: 23, groups: 3, followers: 156 },
      location: 'São Paulo, SP',
      verified: true,
      reports: 0
    },
    {
      id: '2',
      name: 'TechCorp Inovação',
      email: 'contato@techcorp.com',
      type: 'Empresa',
      status: 'Ativo',
      joinDate: '2024-03-01',
      lastActive: '1 hora atrás',
      avatar: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=150&h=150&fit=crop&crop=center',
      stats: { posts: 12, groups: 0, jobPosts: 8, candidates: 145 },
      location: 'São Paulo, SP',
      verified: true,
      reports: 0
    },
    {
      id: '3',
      name: 'Maria Santos',
      email: 'maria@email.com',
      type: 'Estudante',
      status: 'Ativo',
      joinDate: '2024-02-20',
      lastActive: '3 horas atrás',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      stats: { posts: 45, groups: 5, followers: 234 },
      location: 'Rio de Janeiro, RJ',
      verified: false,
      reports: 0
    },
    {
      id: '4',
      name: 'Pedro Costa',
      email: 'pedro@email.com',
      type: 'Estudante',
      status: 'Suspenso',
      joinDate: '2024-01-30',
      lastActive: '2 dias atrás',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      stats: { posts: 8, groups: 2, followers: 45 },
      location: 'Belo Horizonte, MG',
      verified: false,
      reports: 2
    },
    {
      id: '5',
      name: 'StartupXYZ',
      email: 'rh@startupxyz.com',
      type: 'Empresa',
      status: 'Ativo',
      joinDate: '2024-03-15',
      lastActive: '6 horas atrás',
      avatar: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=150&h=150&fit=crop&crop=center',
      stats: { posts: 6, groups: 0, jobPosts: 4, candidates: 78 },
      location: 'Florianópolis, SC',
      verified: false,
      reports: 0
    }
  ];

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedFilter === 'all' || user.type === selectedFilter;
    const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleSuspendUser = (userId: string) => {
    console.log('Suspendendo usuário:', userId);
  };

  const handleVerifyUser = (userId: string) => {
    console.log('Verificando usuário:', userId);
  };

  const handleDeleteUser = (userId: string) => {
    console.log('Deletando usuário:', userId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ativo': return 'default';
      case 'Suspenso': return 'secondary';
      case 'Banido': return 'destructive';
      default: return 'outline';
    }
  };

  const UserDetailModal = ({ user }: { user: User }) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Eye className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Detalhes do {user.type === 'Empresa' ? 'Perfil Empresarial' : 'Usuário'}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Header com Avatar e Info Básica */}
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={user.avatar} />
              <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-semibold">{user.name}</h3>
                {user.verified && (
                  <Badge variant="default" className="gap-1">
                    <Shield className="h-3 w-3" />
                    Verificado
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {user.location}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Desde {new Date(user.joinDate).toLocaleDateString('pt-BR')}
                </div>
              </div>
            </div>
            <Badge variant={getStatusColor(user.status)}>{user.status}</Badge>
          </div>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Visão Geral</TabsTrigger>
              <TabsTrigger value="activity">Atividade</TabsTrigger>
              <TabsTrigger value="moderation">Moderação</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-4">
              {/* Estatísticas */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-muted rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold">{user.stats.posts}</div>
                  <div className="text-xs text-muted-foreground">Posts</div>
                </div>
                <div className="bg-muted rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold">{user.stats.groups}</div>
                  <div className="text-xs text-muted-foreground">Grupos</div>
                </div>
                {user.type === 'Estudante' ? (
                  <div className="bg-muted rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold">{user.stats.followers}</div>
                    <div className="text-xs text-muted-foreground">Seguidores</div>
                  </div>
                ) : (
                  <>
                    <div className="bg-muted rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold">{user.stats.jobPosts}</div>
                      <div className="text-xs text-muted-foreground">Vagas</div>
                    </div>
                    <div className="bg-muted rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold">{user.stats.candidates}</div>
                      <div className="text-xs text-muted-foreground">Candidatos</div>
                    </div>
                  </>
                )}
              </div>

              {/* Informações Adicionais */}
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                  <span className="text-sm font-medium">Última atividade:</span>
                  <span className="text-sm">{user.lastActive}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                  <span className="text-sm font-medium">Data de cadastro:</span>
                  <span className="text-sm">{new Date(user.joinDate).toLocaleDateString('pt-BR')}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                  <span className="text-sm font-medium">Status de verificação:</span>
                  <Badge variant={user.verified ? 'default' : 'secondary'}>
                    {user.verified ? 'Verificado' : 'Não verificado'}
                  </Badge>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="activity" className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <MessageCircle className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Publicou um novo post</p>
                    <p className="text-xs text-muted-foreground">Hoje às 14:30</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Users className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Entrou em um grupo de estudo</p>
                    <p className="text-xs text-muted-foreground">Ontem às 16:45</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Activity className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Fez login na plataforma</p>
                    <p className="text-xs text-muted-foreground">2 dias atrás</p>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="moderation" className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <Flag className="h-4 w-4 text-red-500" />
                  <span className="text-sm font-medium">Denúncias recebidas:</span>
                </div>
                <Badge variant={user.reports > 0 ? 'destructive' : 'default'}>
                  {user.reports}
                </Badge>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-medium">Ações Administrativas</h4>
                <div className="flex flex-wrap gap-2">
                  {!user.verified && (
                    <Button variant="outline" size="sm" onClick={() => handleVerifyUser(user.id)}>
                      <Shield className="h-4 w-4 mr-2" />
                      Verificar Perfil
                    </Button>
                  )}
                  {user.status === 'Ativo' && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Ban className="h-4 w-4 mr-2" />
                          Suspender
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Suspender {user.type === 'Empresa' ? 'Empresa' : 'Usuário'}</AlertDialogTitle>
                          <AlertDialogDescription>
                            Tem certeza que deseja suspender {user.name}? Esta ação pode ser revertida.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleSuspendUser(user.id)}>
                            Suspender
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                  <Button variant="outline" size="sm">
                    <Mail className="h-4 w-4 mr-2" />
                    Enviar Mensagem
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" size="sm">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Deletar
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Deletar {user.type === 'Empresa' ? 'Empresa' : 'Usuário'}</AlertDialogTitle>
                        <AlertDialogDescription>
                          Esta ação não pode ser desfeita. Todos os dados de {user.name} serão permanentemente removidos.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDeleteUser(user.id)}>
                          Deletar Permanentemente
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Gestão de Usuários e Empresas</CardTitle>
            <CardDescription>Gerencie perfis de estudantes e empresas parceiras</CardDescription>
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
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="Estudante">Estudantes</SelectItem>
                <SelectItem value="Empresa">Empresas</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos Status</SelectItem>
                <SelectItem value="Ativo">Ativo</SelectItem>
                <SelectItem value="Suspenso">Suspenso</SelectItem>
                <SelectItem value="Banido">Banido</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Usuário/Empresa</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Verificação</TableHead>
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
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {user.location}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={user.type === 'Empresa' ? 'default' : 'secondary'} className="gap-1">
                    {user.type === 'Empresa' ? (
                      <><Building2 className="h-3 w-3" /> Empresa</>
                    ) : (
                      <><Users className="h-3 w-3" /> Estudante</>
                    )}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusColor(user.status)}>
                    {user.status}
                  </Badge>
                  {user.reports > 0 && (
                    <div className="flex items-center gap-1 mt-1">
                      <Flag className="h-3 w-3 text-red-500" />
                      <span className="text-xs text-red-500">{user.reports} denúncias</span>
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  <Badge variant={user.verified ? 'default' : 'outline'} className="gap-1">
                    {user.verified ? (
                      <><Shield className="h-3 w-3" /> Verificado</>
                    ) : (
                      'Não verificado'
                    )}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Activity className="h-3 w-3" />
                    {user.lastActive}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Desde {new Date(user.joinDate).toLocaleDateString('pt-BR')}
                  </p>
                </TableCell>
                <TableCell>
                  <div className="text-sm space-y-1">
                    <div className="flex items-center gap-2">
                      <span>{user.stats.posts} posts</span>
                      <span>{user.stats.groups} grupos</span>
                    </div>
                    {user.type === 'Estudante' ? (
                      <p className="text-muted-foreground text-xs">{user.stats.followers} seguidores</p>
                    ) : (
                      <p className="text-muted-foreground text-xs">
                        {user.stats.jobPosts} vagas • {user.stats.candidates} candidatos
                      </p>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <UserDetailModal user={user} />
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    {user.status === 'Ativo' ? (
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Ban className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Suspender {user.type}</AlertDialogTitle>
                            <AlertDialogDescription>
                              Tem certeza que deseja suspender {user.name}? Esta ação pode ser revertida.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleSuspendUser(user.id)}>
                              Suspender
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    ) : (
                      <Button variant="outline" size="sm" onClick={() => handleSuspendUser(user.id)}>
                        <UserCheck className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}