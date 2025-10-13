import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Star, Clock, BookOpen, Target, TrendingUp } from 'lucide-react';

interface StudyRecommendation {
  id: string;
  title: string;
  type: 'course' | 'book' | 'video' | 'practice';
  subject: string;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  estimatedTime: string;
  rating: number;
  completionRate: number;
  tags: string[];
  description: string;
  matchScore: number;
}

export function SmartRecommendations() {
  const recommendations: StudyRecommendation[] = [
    {
      id: '1',
      title: 'Algoritmos de Ordenação Avançados',
      type: 'course',
      subject: 'Ciência da Computação',
      difficulty: 'Médio',
      estimatedTime: '4h 30min',
      rating: 4.8,
      completionRate: 85,
      tags: ['QuickSort', 'MergeSort', 'HeapSort'],
      description: 'Curso completo sobre algoritmos de ordenação com implementações práticas.',
      matchScore: 95
    },
    {
      id: '2',
      title: 'Estruturas de Dados Fundamentais',
      type: 'book',
      subject: 'Programação',
      difficulty: 'Fácil',
      estimatedTime: '2h 15min',
      rating: 4.6,
      completionRate: 92,
      tags: ['Arrays', 'Listas', 'Pilhas', 'Filas'],
      description: 'Guia essencial para entender estruturas de dados básicas.',
      matchScore: 88
    },
    {
      id: '3',
      title: 'Exercícios de Programação Dinâmica',
      type: 'practice',
      subject: 'Algoritmos',
      difficulty: 'Difícil',
      estimatedTime: '6h 00min',
      rating: 4.9,
      completionRate: 78,
      tags: ['DP', 'Otimização', 'Recursão'],
      description: 'Conjunto de exercícios práticos para dominar programação dinâmica.',
      matchScore: 82
    },
    {
      id: '4',
      title: 'Design Patterns em JavaScript',
      type: 'video',
      subject: 'Desenvolvimento Web',
      difficulty: 'Médio',
      estimatedTime: '3h 45min',
      rating: 4.7,
      completionRate: 89,
      tags: ['Singleton', 'Observer', 'Factory'],
      description: 'Vídeo-aulas sobre padrões de design aplicados em JavaScript.',
      matchScore: 90
    }
  ];

  const userProgress = {
    completedRecommendations: 12,
    totalRecommendations: 15,
    averageRating: 4.6,
    timeSpent: '45h 30min'
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'course': return <BookOpen className="h-4 w-4" />;
      case 'book': return <BookOpen className="h-4 w-4" />;
      case 'video': return <Clock className="h-4 w-4" />;
      case 'practice': return <Target className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Fácil': return 'bg-green-500';
      case 'Médio': return 'bg-yellow-500';
      case 'Difícil': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Seu Progresso de Aprendizado
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <h3 className="text-2xl font-semibold">{userProgress.completedRecommendations}</h3>
              <p className="text-sm text-muted-foreground">Recomendações Concluídas</p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-semibold">{userProgress.averageRating}</h3>
              <p className="text-sm text-muted-foreground">Avaliação Média</p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-semibold">{userProgress.timeSpent}</h3>
              <p className="text-sm text-muted-foreground">Tempo Total</p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-semibold">80%</h3>
              <p className="text-sm text-muted-foreground">Taxa de Conclusão</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Progresso Geral</span>
              <span>{userProgress.completedRecommendations}/{userProgress.totalRecommendations}</span>
            </div>
            <Progress value={(userProgress.completedRecommendations / userProgress.totalRecommendations) * 100} />
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-2xl mb-2">Recomendações Personalizadas</h2>
        <p className="text-muted-foreground mb-6">
          Baseado no seu perfil de aprendizado e histórico de estudos
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recommendations.map((recommendation) => (
            <Card key={recommendation.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      {getTypeIcon(recommendation.type)}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg leading-tight">{recommendation.title}</CardTitle>
                      <CardDescription>{recommendation.subject}</CardDescription>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm">
                      <div className={`w-2 h-2 rounded-full ${getDifficultyColor(recommendation.difficulty)}`} />
                      {recommendation.difficulty}
                    </div>
                    <Badge variant="outline" className="mt-1">
                      {recommendation.matchScore}% match
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{recommendation.description}</p>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {recommendation.estimatedTime}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    {recommendation.rating}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Taxa de conclusão</span>
                    <span>{recommendation.completionRate}%</span>
                  </div>
                  <Progress value={recommendation.completionRate} className="h-2" />
                </div>

                <div className="flex flex-wrap gap-1">
                  {recommendation.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1" size="sm">
                    Começar Agora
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