import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useMobile } from './ui/use-mobile';
import { 
  Building2, MapPin, Calendar, Globe, Users, Settings, Edit2, Share2, 
  MessageCircle, Briefcase, Award, ExternalLink, Phone, Mail, 
  Target, TrendingUp, Star
} from 'lucide-react';

interface CompanyProfile {
  id: string;
  name: string;
  slug: string;
  email: string;
  avatar: string;
  coverImage: string;
  description: string;
  website: string;
  phone: string;
  industry: string;
  size: string;
  location: string;
  founded: string;
  joinDate: string;
  stats: {
    jobPosts: number;
    followers: number;
    candidates: number;
    reviews: number;
    rating: number;
  };
  specialties: string[];
  benefits: string[];
  recentJobs: Array<{
    id: string;
    title: string;
    type: 'Estágio' | 'CLT' | 'PJ' | 'Trainee';
    location: string;
    salary?: string;
    posted: string;
    applicants: number;
  }>;
  reviews: Array<{
    id: string;
    author: string;
    rating: number;
    comment: string;
    date: string;
    position: string;
  }>;
}

interface CompanyProfileProps {
  companyData?: any;
  isOwnProfile?: boolean;
}

export function CompanyProfile({ companyData, isOwnProfile = false }: CompanyProfileProps) {
  const isMobile = useMobile();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<CompanyProfile>({
    id: companyData?.id || '1',
    name: companyData?.name || 'TechCorp Inovação',
    slug: companyData?.slug || 'techcorp',
    email: companyData?.email || 'contato@techcorp.com',
    avatar: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop&crop=center',
    coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=400&fit=crop&crop=center',
    description: 'Empresa líder em soluções tecnológicas inovadoras, especializada em desenvolvimento de software, inteligência artificial e transformação digital. Oferecemos oportunidades incríveis para estudantes e profissionais que buscam crescer em suas carreiras.',
    website: 'https://techcorp.com.br',
    phone: '+55 (11) 3456-7890',
    industry: 'Tecnologia da Informação',
    size: '100-500 funcionários',
    location: 'São Paulo, SP',
    founded: '2015',
    joinDate: '2024-03-01',
    stats: {
      jobPosts: 12,
      followers: 1250,
      candidates: 340,
      reviews: 48,
      rating: 4.6
    },
    specialties: ['Desenvolvimento Web', 'Mobile Apps', 'IA & Machine Learning', 'Cloud Computing', 'DevOps'],
    benefits: ['Vale refeição', 'Plano de saúde', 'Home office', 'Auxílio educação', 'Gympass', 'Horário flexível'],
    recentJobs: [
      {
        id: '1',
        title: 'Desenvolvedor Frontend React',
        type: 'CLT',
        location: 'São Paulo, SP',
        salary: 'R$ 8.000 - R$ 12.000',
        posted: '2024-09-20',
        applicants: 45
      },
      {
        id: '2',
        title: 'Estágio em Data Science',
        type: 'Estágio',
        location: 'São Paulo, SP',
        posted: '2024-09-18',
        applicants: 78
      },
      {
        id: '3',
        title: 'UX/UI Designer Sênior',
        type: 'CLT',
        location: 'Remote',
        salary: 'R$ 10.000 - R$ 15.000',
        posted: '2024-09-15',
        applicants: 32
      }
    ],
    reviews: [
      {
        id: '1',
        author: 'Ana Silva',
        rating: 5,
        comment: 'Excelente ambiente de trabalho, equipe muito colaborativa e projetos desafiadores. Recomendo!',
        date: '2024-09-10',
        position: 'Desenvolvedora Frontend'
      },
      {
        id: '2',
        author: 'João Santos',
        rating: 4,
        comment: 'Boa empresa para crescer profissionalmente. Benefícios interessantes e gestão transparente.',
        date: '2024-09-05',
        position: 'Estagiário em Backend'
      }
    ]
  });

  const [editForm, setEditForm] = useState(profile);

  const handleSaveProfile = () => {
    setProfile(editForm);
    setIsEditing(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
      />
    ));
  };

  return (
    <div className={`${isMobile ? 'space-y-4' : 'max-w-6xl mx-auto space-y-6'}`}>
      {/* Cover Photo and Company Info */}
      <Card className="overflow-hidden">
        <div className="relative">
          {/* Cover Image */}
          <div 
            className={`${isMobile ? 'h-32' : 'h-56'} bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 bg-cover bg-center relative`}
            style={{ backgroundImage: `url(${profile.coverImage})` }}
          >
            <div className="absolute inset-0 bg-black/30"></div>
            {isOwnProfile && (
              <div className={`absolute ${isMobile ? 'top-2 right-2' : 'top-4 right-4'}`}>
                <Dialog open={isEditing} onOpenChange={setIsEditing}>
                  <DialogTrigger asChild>
                    <Button variant="secondary" size={isMobile ? "sm" : "sm"}>
                      <Settings className={`h-4 w-4 ${isMobile ? '' : 'mr-2'}`} />
                      {!isMobile && "Editar Perfil"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Editar Perfil da Empresa</DialogTitle>
                      <DialogDescription>
                        Atualize as informações da sua empresa
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Nome da Empresa</Label>
                          <Input
                            id="name"
                            value={editForm.name}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="website">Website</Label>
                          <Input
                            id="website"
                            value={editForm.website}
                            onChange={(e) => setEditForm({ ...editForm, website: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="description">Descrição da Empresa</Label>
                        <Textarea
                          id="description"
                          value={editForm.description}
                          onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                          rows={4}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="industry">Setor</Label>
                          <Input
                            id="industry"
                            value={editForm.industry}
                            onChange={(e) => setEditForm({ ...editForm, industry: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="size">Tamanho da Empresa</Label>
                          <Select value={editForm.size} onValueChange={(value) => setEditForm({ ...editForm, size: value })}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1-10 funcionários">1-10 funcionários</SelectItem>
                              <SelectItem value="11-50 funcionários">11-50 funcionários</SelectItem>
                              <SelectItem value="51-100 funcionários">51-100 funcionários</SelectItem>
                              <SelectItem value="100-500 funcionários">100-500 funcionários</SelectItem>
                              <SelectItem value="500+ funcionários">500+ funcionários</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="location">Localização</Label>
                          <Input
                            id="location"
                            value={editForm.location}
                            onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Telefone</Label>
                          <Input
                            id="phone"
                            value={editForm.phone}
                            onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="specialties">Especialidades (separadas por vírgula)</Label>
                        <Input
                          id="specialties"
                          value={editForm.specialties.join(', ')}
                          onChange={(e) => setEditForm({ ...editForm, specialties: e.target.value.split(',').map(s => s.trim()) })}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="benefits">Benefícios (separados por vírgula)</Label>
                        <Input
                          id="benefits"
                          value={editForm.benefits.join(', ')}
                          onChange={(e) => setEditForm({ ...editForm, benefits: e.target.value.split(',').map(b => b.trim()) })}
                        />
                      </div>

                      <div className="flex gap-2 justify-end">
                        <Button variant="outline" onClick={() => setIsEditing(false)}>
                          Cancelar
                        </Button>
                        <Button onClick={handleSaveProfile}>
                          Salvar Alterações
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            )}
          </div>

          {/* Company Info */}
          <div className={`${isMobile ? 'p-4' : 'p-6'}`}>
            <div className={`flex flex-col items-start gap-4 ${isMobile ? '-mt-8' : '-mt-16'} relative`}>
              <Avatar className={`${isMobile ? 'h-20 w-20' : 'h-32 w-32'} border-4 border-background shadow-lg`}>
                <AvatarImage src={profile.avatar} alt={profile.name} />
                <AvatarFallback className={`${isMobile ? 'text-lg' : 'text-2xl'}`}>
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              
              <div className={`w-full ${isMobile ? 'pt-2' : 'pt-16 sm:pt-0'}`}>
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h1 className={`${isMobile ? 'text-xl' : 'text-3xl'} font-bold`}>{profile.name}</h1>
                      <Badge variant="secondary" className="gap-1">
                        <Building2 className="h-3 w-3" />
                        Empresa
                      </Badge>
                    </div>
                    
                    <div className={`flex items-center gap-2 text-sm text-muted-foreground ${isMobile ? 'flex-col items-start gap-1' : 'gap-4 flex-wrap'}`}>
                      <div className="flex items-center gap-1">
                        <Target className="h-4 w-4" />
                        {profile.industry}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {profile.size}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {profile.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Fundada em {profile.founded}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1">
                        {renderStars(profile.stats.rating)}
                        <span className="text-sm font-medium ml-1">{profile.stats.rating}</span>
                        <span className="text-sm text-muted-foreground">({profile.stats.reviews} avaliações)</span>
                      </div>
                    </div>
                  </div>
                  
                  {!isOwnProfile && !isMobile && (
                    <div className="flex gap-2">
                      <Button variant="default">
                        <Users className="h-4 w-4 mr-2" />
                        Seguir
                      </Button>
                      <Button variant="outline">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Contato
                      </Button>
                      <Button variant="outline">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Website
                      </Button>
                    </div>
                  )}
                </div>

                <p className={`mt-4 ${isMobile ? 'text-sm' : 'text-sm'} leading-relaxed`}>{profile.description}</p>

                {/* Contact Info */}
                <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Globe className="h-4 w-4" />
                    <a href={profile.website} className="hover:text-primary" target="_blank" rel="noopener noreferrer">
                      {profile.website}
                    </a>
                  </div>
                  <div className="flex items-center gap-1">
                    <Mail className="h-4 w-4" />
                    <a href={`mailto:${profile.email}`} className="hover:text-primary">
                      {profile.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4" />
                    {profile.phone}
                  </div>
                </div>

                {/* Specialties */}
                <div className="mt-4 space-y-3">
                  <div>
                    <h4 className="font-medium mb-2">Especialidades</h4>
                    <div className="flex flex-wrap gap-1">
                      {profile.specialties.map((specialty, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Benefícios</h4>
                    <div className="flex flex-wrap gap-1">
                      {profile.benefits.map((benefit, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Mobile Action Buttons */}
                {!isOwnProfile && isMobile && (
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" className="flex-1">
                      <Users className="h-4 w-4 mr-2" />
                      Seguir
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Contato
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className={`grid ${isMobile ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-5'} gap-4`}>
        <Card className="text-center">
          <CardContent className={`${isMobile ? 'p-3' : 'p-4'}`}>
            <div className={`${isMobile ? 'text-lg' : 'text-2xl'} font-bold`}>{profile.stats.jobPosts}</div>
            <div className="text-xs text-muted-foreground">Vagas Ativas</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className={`${isMobile ? 'p-3' : 'p-4'}`}>
            <div className={`${isMobile ? 'text-lg' : 'text-2xl'} font-bold`}>{profile.stats.followers}</div>
            <div className="text-xs text-muted-foreground">Seguidores</div>
          </CardContent>
        </Card>
        {!isMobile && (
          <>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold">{profile.stats.candidates}</div>
                <div className="text-sm text-muted-foreground">Candidatos</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold">{profile.stats.reviews}</div>
                <div className="text-sm text-muted-foreground">Avaliações</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-yellow-500">{profile.stats.rating}★</div>
                <div className="text-sm text-muted-foreground">Nota Média</div>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      <div className={`grid ${isMobile ? 'grid-cols-1 gap-4' : 'md:grid-cols-2 gap-6'}`}>
        {/* Recent Job Posts */}
        <Card>
          <CardHeader>
            <CardTitle className={`flex items-center gap-2 ${isMobile ? 'text-base' : ''}`}>
              <Briefcase className="h-5 w-5" />
              Vagas Recentes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {profile.recentJobs.map((job) => (
              <div key={job.id} className="border rounded-lg p-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className={`font-medium ${isMobile ? 'text-sm' : ''}`}>{job.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">{job.type}</Badge>
                      <span className="text-xs text-muted-foreground">{job.location}</span>
                    </div>
                    {job.salary && (
                      <p className="text-sm text-green-600 font-medium mt-1">{job.salary}</p>
                    )}
                    <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                      <span>{formatDate(job.posted)}</span>
                      <span>{job.applicants} candidatos</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full" size="sm">
              Ver Todas as Vagas
            </Button>
          </CardContent>
        </Card>

        {/* Reviews */}
        <Card>
          <CardHeader>
            <CardTitle className={`flex items-center gap-2 ${isMobile ? 'text-base' : ''}`}>
              <Award className="h-5 w-5" />
              Avaliações
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {profile.reviews.slice(0, 2).map((review) => (
              <div key={review.id} className="border rounded-lg p-3">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className={`font-medium ${isMobile ? 'text-sm' : ''}`}>{review.author}</p>
                    <p className="text-xs text-muted-foreground">{review.position}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className={`${isMobile ? 'text-xs' : 'text-sm'} text-muted-foreground mb-2`}>
                  "{review.comment}"
                </p>
                <p className="text-xs text-muted-foreground">{formatDate(review.date)}</p>
              </div>
            ))}
            <Button variant="outline" className="w-full" size="sm">
              Ver Todas as Avaliações
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}