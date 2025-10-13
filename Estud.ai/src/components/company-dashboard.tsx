import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Plus, 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  MapPin, 
  DollarSign,
  Edit,
  Trash2,
  Eye,
  Users,
  TrendingUp
} from 'lucide-react';

interface JobPost {
  id: string;
  title: string;
  type: 'job' | 'internship' | 'course';
  company: string;
  location: string;
  salary?: string;
  description: string;
  requirements: string[];
  benefits?: string[];
  remote: boolean;
  createdAt: string;
  expiresAt: string;
  applicants: number;
  status: 'active' | 'paused' | 'expired';
}

interface CompanyDashboardProps {
  companyData: any;
}

export function CompanyDashboard({ companyData }: CompanyDashboardProps) {
  const [posts, setPosts] = useState<JobPost[]>([
    {
      id: '1',
      title: 'Desenvolvedor Frontend React',
      type: 'job',
      company: companyData?.name || 'Empresa Demo',
      location: 'São Paulo, SP',
      salary: 'R$ 4.000 - R$ 6.000',
      description: 'Buscamos desenvolvedor frontend experiente em React para integrar nossa equipe de tecnologia.',
      requirements: ['React', 'TypeScript', 'Tailwind CSS', '2+ anos de experiência'],
      benefits: ['Vale refeição', 'Plano de saúde', 'Home office'],
      remote: true,
      createdAt: '2024-09-20',
      expiresAt: '2024-10-20',
      applicants: 23,
      status: 'active'
    },
    {
      id: '2',
      title: 'Estágio em Marketing Digital',
      type: 'internship',
      company: companyData?.name || 'Empresa Demo',
      location: 'Rio de Janeiro, RJ',
      salary: 'R$ 800',
      description: 'Oportunidade de estágio para estudantes de marketing interessados em marketing digital.',
      requirements: ['Cursando Marketing/Publicidade', 'Conhecimento em redes sociais', 'Proatividade'],
      benefits: ['Vale transporte', 'Certificado de estágio'],
      remote: false,
      createdAt: '2024-09-18',
      expiresAt: '2024-10-18',
      applicants: 12,
      status: 'active'
    }
  ]);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<JobPost | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    type: 'job' as 'job' | 'internship' | 'course',
    location: '',
    salary: '',
    description: '',
    requirements: '',
    benefits: '',
    remote: false,
    expiresAt: ''
  });

  const stats = {
    totalPosts: posts.length,
    activePosts: posts.filter(p => p.status === 'active').length,
    totalApplicants: posts.reduce((sum, p) => sum + p.applicants, 0),
    avgApplicants: Math.round(posts.reduce((sum, p) => sum + p.applicants, 0) / posts.length) || 0
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newPost: JobPost = {
      id: editingPost?.id || Date.now().toString(),
      title: formData.title,
      type: formData.type,
      company: companyData?.name || 'Empresa Demo',
      location: formData.location,
      salary: formData.salary,
      description: formData.description,
      requirements: formData.requirements.split(',').map(r => r.trim()).filter(Boolean),
      benefits: formData.benefits ? formData.benefits.split(',').map(b => b.trim()).filter(Boolean) : [],
      remote: formData.remote,
      createdAt: editingPost?.createdAt || new Date().toISOString().split('T')[0],
      expiresAt: formData.expiresAt,
      applicants: editingPost?.applicants || 0,
      status: 'active'
    };

    if (editingPost) {
      setPosts(prev => prev.map(p => p.id === editingPost.id ? newPost : p));
    } else {
      setPosts(prev => [newPost, ...prev]);
    }

    // Reset form
    setFormData({
      title: '',
      type: 'job',
      location: '',
      salary: '',
      description: '',
      requirements: '',
      benefits: '',
      remote: false,
      expiresAt: ''
    });
    setEditingPost(null);
    setIsCreateModalOpen(false);
  };

  const handleEdit = (post: JobPost) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      type: post.type,
      location: post.location,
      salary: post.salary || '',
      description: post.description,
      requirements: post.requirements.join(', '),
      benefits: post.benefits?.join(', ') || '',
      remote: post.remote,
      expiresAt: post.expiresAt
    });
    setIsCreateModalOpen(true);
  };

  const handleDelete = (postId: string) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
  };

  const togglePostStatus = (postId: string) => {
    setPosts(prev => prev.map(p => 
      p.id === postId 
        ? { ...p, status: p.status === 'active' ? 'paused' : 'active' }
        : p
    ));
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'job': return <Briefcase className="h-4 w-4" />;
      case 'internship': return <Users className="h-4 w-4" />;
      case 'course': return <GraduationCap className="h-4 w-4" />;
      default: return <Briefcase className="h-4 w-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'job': return 'Vaga';
      case 'internship': return 'Estágio';
      case 'course': return 'Curso';
      default: return 'Vaga';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-semibold">Dashboard Empresarial</h2>
          <p className="text-muted-foreground">
            Gerencie suas vagas, estágios e cursos na plataforma
          </p>
        </div>
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nova Publicação
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingPost ? 'Editar Publicação' : 'Nova Publicação'}
              </DialogTitle>
              <DialogDescription>
                Preencha as informações para publicar uma vaga, estágio ou curso
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título *</Label>
                  <Input
                    id="title"
                    placeholder="Ex: Desenvolvedor Frontend"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Tipo *</Label>
                  <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="job">Vaga de Emprego</SelectItem>
                      <SelectItem value="internship">Estágio</SelectItem>
                      <SelectItem value="course">Curso/Treinamento</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Localização *</Label>
                  <Input
                    id="location"
                    placeholder="Ex: São Paulo, SP"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="salary">Salário/Bolsa</Label>
                  <Input
                    id="salary"
                    placeholder="Ex: R$ 2.000 - R$ 4.000"
                    value={formData.salary}
                    onChange={(e) => handleInputChange('salary', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descrição *</Label>
                <Textarea
                  id="description"
                  placeholder="Descreva a vaga, responsabilidades e perfil desejado..."
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={4}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="requirements">Requisitos *</Label>
                <Textarea
                  id="requirements"
                  placeholder="Separe os requisitos por vírgula: React, TypeScript, 2+ anos experiência"
                  value={formData.requirements}
                  onChange={(e) => handleInputChange('requirements', e.target.value)}
                  rows={2}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="benefits">Benefícios</Label>
                <Textarea
                  id="benefits"
                  placeholder="Separe os benefícios por vírgula: Vale refeição, Plano de saúde, Home office"
                  value={formData.benefits}
                  onChange={(e) => handleInputChange('benefits', e.target.value)}
                  rows={2}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="remote"
                    checked={formData.remote}
                    onCheckedChange={(checked) => handleInputChange('remote', checked)}
                  />
                  <Label htmlFor="remote">Trabalho remoto</Label>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expiresAt">Data de Expiração *</Label>
                  <Input
                    id="expiresAt"
                    type="date"
                    value={formData.expiresAt}
                    onChange={(e) => handleInputChange('expiresAt', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit">
                  {editingPost ? 'Atualizar' : 'Publicar'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">{stats.totalPosts}</h3>
                <p className="text-sm text-muted-foreground">Total de Posts</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">{stats.activePosts}</h3>
                <p className="text-sm text-muted-foreground">Posts Ativos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Users className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">{stats.totalApplicants}</h3>
                <p className="text-sm text-muted-foreground">Candidatos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <Eye className="h-6 w-6 text-orange-500" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">{stats.avgApplicants}</h3>
                <p className="text-sm text-muted-foreground">Média por Post</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Posts Management */}
      <div>
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">Todas as Publicações</TabsTrigger>
            <TabsTrigger value="active">Ativas</TabsTrigger>
            <TabsTrigger value="paused">Pausadas</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {posts.map((post) => (
              <Card key={post.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(post.type)}
                        <CardTitle className="text-lg">{post.title}</CardTitle>
                        <Badge variant={
                          post.status === 'active' ? 'default' :
                          post.status === 'paused' ? 'secondary' : 'destructive'
                        }>
                          {post.status === 'active' ? 'Ativa' :
                           post.status === 'paused' ? 'Pausada' : 'Expirada'}
                        </Badge>
                        <Badge variant="outline">
                          {getTypeLabel(post.type)}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {post.location}
                        </div>
                        {post.salary && (
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            {post.salary}
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Expira em {new Date(post.expiresAt).toLocaleDateString('pt-BR')}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <p className="text-sm font-medium">{post.applicants} candidatos</p>
                        <p className="text-xs text-muted-foreground">
                          Criado em {new Date(post.createdAt).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="outline" onClick={() => handleEdit(post)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => togglePostStatus(post.id)}
                        >
                          {post.status === 'active' ? 'Pausar' : 'Ativar'}
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => handleDelete(post.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    {post.description}
                  </p>
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm font-medium mb-1">Requisitos:</p>
                      <div className="flex flex-wrap gap-1">
                        {post.requirements.map((req, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {req}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    {post.benefits && post.benefits.length > 0 && (
                      <div>
                        <p className="text-sm font-medium mb-1">Benefícios:</p>
                        <div className="flex flex-wrap gap-1">
                          {post.benefits.map((benefit, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {benefit}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="active" className="space-y-4">
            {posts.filter(p => p.status === 'active').map((post) => (
              <Card key={post.id}>
                {/* Repetir o mesmo layout do card acima */}
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(post.type)}
                        <CardTitle className="text-lg">{post.title}</CardTitle>
                        <Badge>Ativa</Badge>
                        <Badge variant="outline">
                          {getTypeLabel(post.type)}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {post.location}
                        </div>
                        {post.salary && (
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            {post.salary}
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Expira em {new Date(post.expiresAt).toLocaleDateString('pt-BR')}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <p className="text-sm font-medium">{post.applicants} candidatos</p>
                        <p className="text-xs text-muted-foreground">
                          Criado em {new Date(post.createdAt).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="outline" onClick={() => handleEdit(post)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => togglePostStatus(post.id)}
                        >
                          Pausar
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => handleDelete(post.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    {post.description}
                  </p>
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm font-medium mb-1">Requisitos:</p>
                      <div className="flex flex-wrap gap-1">
                        {post.requirements.map((req, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {req}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    {post.benefits && post.benefits.length > 0 && (
                      <div>
                        <p className="text-sm font-medium mb-1">Benefícios:</p>
                        <div className="flex flex-wrap gap-1">
                          {post.benefits.map((benefit, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {benefit}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="paused" className="space-y-4">
            {posts.filter(p => p.status === 'paused').length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <p className="text-muted-foreground">Nenhuma publicação pausada</p>
                </CardContent>
              </Card>
            ) : (
              posts.filter(p => p.status === 'paused').map((post) => (
                <Card key={post.id}>
                  {/* Mesmo layout com badge "Pausada" */}
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          {getTypeIcon(post.type)}
                          <CardTitle className="text-lg">{post.title}</CardTitle>
                          <Badge variant="secondary">Pausada</Badge>
                          <Badge variant="outline">
                            {getTypeLabel(post.type)}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="outline" onClick={() => handleEdit(post)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => togglePostStatus(post.id)}
                        >
                          Ativar
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => handleDelete(post.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}