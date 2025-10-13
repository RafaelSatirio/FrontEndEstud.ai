import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MapPin, Clock, DollarSign, Building, Users, Zap } from 'lucide-react';

interface JobOpportunity {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Estágio' | 'Trainee' | 'Júnior' | 'Freelance';
  salary: string;
  posted: string;
  deadline: string;
  skills: string[];
  description: string;
  matchScore: number;
  remote: boolean;
}

export function JobOpportunities() {
  // Simular dados das empresas parceiras
  const companyOpportunities: JobOpportunity[] = [
    {
      id: 'comp-1',
      title: 'Desenvolvedor Frontend React',
      company: 'TechCorp Solutions',
      location: 'São Paulo, SP',
      type: 'Júnior',
      salary: 'R$ 4.000 - R$ 6.000',
      posted: '1 dia atrás',
      deadline: '2024-10-20',
      skills: ['React', 'TypeScript', 'Tailwind CSS', '2+ anos de experiência'],
      description: 'Buscamos desenvolvedor frontend experiente em React para integrar nossa equipe de tecnologia.',
      matchScore: 96,
      remote: true
    },
    {
      id: 'comp-2',
      title: 'Estágio em Marketing Digital',
      company: 'TechCorp Solutions',
      location: 'Rio de Janeiro, RJ',
      type: 'Estágio',
      salary: 'R$ 800',
      posted: '2 dias atrás',
      deadline: '2024-10-18',
      skills: ['Cursando Marketing/Publicidade', 'Conhecimento em redes sociais', 'Proatividade'],
      description: 'Oportunidade de estágio para estudantes de marketing interessados em marketing digital.',
      matchScore: 89,
      remote: false
    }
  ];

  const regularOpportunities: JobOpportunity[] = [
    {
      id: '1',
      title: 'Estágio em Desenvolvimento Frontend',
      company: 'TechStart Solutions',
      location: 'São Paulo, SP',
      type: 'Estágio',
      salary: 'R$ 1.200 - R$ 1.800',
      posted: '2 dias atrás',
      deadline: '2024-09-30',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Git'],
      description: 'Oportunidade para desenvolver interfaces modernas e responsivas.',
      matchScore: 94,
      remote: true
    },
    {
      id: '2',
      title: 'Trainee em Data Science',
      company: 'DataCorp Analytics',
      location: 'Rio de Janeiro, RJ',
      type: 'Trainee',
      salary: 'R$ 2.500 - R$ 3.500',
      posted: '1 dia atrás',
      deadline: '2024-10-15',
      skills: ['Python', 'Machine Learning', 'SQL', 'Power BI'],
      description: 'Programa de trainee focado em análise de dados e inteligência artificial.',
      matchScore: 88,
      remote: false
    },
    {
      id: '3',
      title: 'Desenvolvedor Júnior Mobile',
      company: 'AppMakers Studio',
      location: 'Belo Horizonte, MG',
      type: 'Júnior',
      salary: 'R$ 3.000 - R$ 4.500',
      posted: '3 dias atrás',
      deadline: '2024-09-25',
      skills: ['React Native', 'JavaScript', 'Firebase', 'UX/UI'],
      description: 'Desenvolvimento de aplicativos móveis para startups e empresas.',
      matchScore: 82,
      remote: true
    },
    {
      id: '4',
      title: 'Freelancer UI/UX Design',
      company: 'Design Hub',
      location: 'Remoto',
      type: 'Freelance',
      salary: 'R$ 50 - R$ 120/hora',
      posted: '5 dias atrás',
      deadline: '2024-10-01',
      skills: ['Figma', 'Photoshop', 'Prototipagem', 'Design System'],
      description: 'Projetos de design para interfaces web e mobile.',
      matchScore: 76,
      remote: true
    },
    {
      id: '5',
      title: 'Estágio em Marketing Digital',
      company: 'Growth Marketing Co',
      location: 'Florianópolis, SC',
      type: 'Estágio',
      salary: 'R$ 1.000 - R$ 1.500',
      posted: '1 semana atrás',
      deadline: '2024-09-28',
      skills: ['Google Ads', 'Analytics', 'SEO', 'Social Media'],
      description: 'Apoio em campanhas digitais e análise de performance.',
      matchScore: 69,
      remote: true
    },
    {
      id: '6',
      title: 'Desenvolvedor Backend Node.js',
      company: 'CloudTech Systems',
      location: 'Brasília, DF',
      type: 'Júnior',
      salary: 'R$ 4.000 - R$ 6.000',
      posted: '4 dias atrás',
      deadline: '2024-10-10',
      skills: ['Node.js', 'MongoDB', 'AWS', 'Docker'],
      description: 'Desenvolvimento de APIs e microserviços em ambiente cloud.',
      matchScore: 91,
      remote: false
    }
  ];

  // Combinar oportunidades das empresas parceiras com as regulares
  const opportunities = [...companyOpportunities, ...regularOpportunities];

  const stats = {
    totalOpportunities: 127,
    newThisWeek: 23,
    averageMatch: 84
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Estágio': return 'bg-blue-500';
      case 'Trainee': return 'bg-green-500';
      case 'Júnior': return 'bg-purple-500';
      case 'Freelance': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Building className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">{stats.totalOpportunities}</h3>
                <p className="text-sm text-muted-foreground">Oportunidades Ativas</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">{stats.newThisWeek}</h3>
                <p className="text-sm text-muted-foreground">Novas Esta Semana</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">{stats.averageMatch}%</h3>
                <p className="text-sm text-muted-foreground">Match Médio</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-2xl mb-2">Oportunidades Recomendadas</h2>
        <p className="text-muted-foreground mb-6">
          Baseado no seu perfil acadêmico e habilidades desenvolvidas
        </p>

        <div className="space-y-4">
          {opportunities.map((opportunity) => (
            <Card key={opportunity.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-xl">{opportunity.title}</CardTitle>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        {opportunity.matchScore}% match
                      </Badge>
                      {opportunity.remote && (
                        <Badge variant="secondary">Remoto</Badge>
                      )}
                    </div>
                    <CardDescription className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Building className="h-4 w-4" />
                        {opportunity.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {opportunity.location}
                      </span>
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <Badge className={`${getTypeColor(opportunity.type)} text-white`}>
                      {opportunity.type}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{opportunity.description}</p>

                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    {opportunity.salary}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    Publicado {opportunity.posted}
                  </div>
                  <div className="text-red-600">
                    Prazo: {new Date(opportunity.deadline).toLocaleDateString('pt-BR')}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {opportunity.skills.map((skill, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1" size="sm">
                    Candidatar-se
                  </Button>
                  <Button variant="outline" size="sm">
                    Ver Detalhes
                  </Button>
                  <Button variant="outline" size="sm">
                    Salvar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}