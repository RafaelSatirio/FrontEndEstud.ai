import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ScrollArea } from './ui/scroll-area';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import {
  ArrowLeft,
  Users,
  Calendar,
  MapPin,
  Clock,
  MessageSquare,
  Crown,
  Shield,
  BookOpen,
  Target,
} from 'lucide-react';

interface StudyGroup {
  id: string;
  name: string;
  subject: string;
  members: number;
  maxMembers: number;
  nextSession: string;
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  topics: string[];
  description?: string;
  isRemote?: boolean;
  location?: string;
}

interface GroupMember {
  id: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'moderator' | 'member';
  joinedAt: string;
}

interface GroupDetailsProps {
  group: StudyGroup;
  onBack: () => void;
  onJoinChat: () => void;
}

export function GroupDetails({ group, onBack, onJoinChat }: GroupDetailsProps) {
  const [members] = useState<GroupMember[]>([
    {
      id: 'admin1',
      name: 'Prof. Silva',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      role: 'admin',
      joinedAt: '2024-09-20T10:00:00Z'
    },
    {
      id: 'mod1',
      name: 'Carlos Lima',
      role: 'moderator',
      joinedAt: '2024-09-21T14:00:00Z'
    },
    {
      id: 'user2',
      name: 'Ana Santos',
      role: 'member',
      joinedAt: '2024-09-22T16:00:00Z'
    },
    {
      id: 'user3',
      name: 'João Silva',
      role: 'member',
      joinedAt: '2024-09-23T11:00:00Z'
    },
    {
      id: 'user4',
      name: 'Maria Costa',
      role: 'member',
      joinedAt: '2024-09-24T09:00:00Z'
    }
  ]);

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Crown className="h-3 w-3 text-yellow-500" />;
      case 'moderator':
        return <Shield className="h-3 w-3 text-blue-500" />;
      default:
        return null;
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin':
        return 'Administrador';
      case 'moderator':
        return 'Moderador';
      default:
        return 'Membro';
    }
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }),
      time: date.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
      })
    };
  };

  const nextSession = formatDateTime(group.nextSession);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b bg-background/95 backdrop-blur">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        
        <div className="flex items-center gap-3 flex-1">
          <div className="p-2 bg-primary/10 rounded-full">
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold">Detalhes do Grupo</h2>
            <p className="text-sm text-muted-foreground">{group.name}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1 p-6">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Group Info */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl">{group.name}</CardTitle>
                  <CardDescription className="text-base mt-1">{group.subject}</CardDescription>
                </div>
                <Badge variant={
                  group.level === 'Iniciante' ? 'secondary' : 
                  group.level === 'Intermediário' ? 'default' : 'destructive'
                }>
                  {group.level}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {group.description && (
                <p className="text-muted-foreground">{group.description}</p>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span>{group.members}/{group.maxMembers} membros</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>{nextSession.date}</span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{nextSession.time}</span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{group.isRemote ? 'Online' : group.location || 'Presencial'}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Topics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="h-5 w-5" />
                Tópicos de Estudo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {group.topics.map((topic, index) => (
                  <Badge key={index} variant="outline">
                    {topic}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Members */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5" />
                Membros ({members.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {members.slice(0, 5).map((member) => (
                  <div key={member.id} className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={member.avatar} />
                      <AvatarFallback>
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{member.name}</span>
                        {getRoleIcon(member.role)}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {getRoleLabel(member.role)}
                      </p>
                    </div>
                  </div>
                ))}
                
                {members.length > 5 && (
                  <div className="text-center">
                    <Button variant="ghost" size="sm">
                      Ver todos os {members.length} membros
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Group Rules */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Regras do Grupo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• Seja respeitoso com todos os membros</p>
                <p>• Mantenha as discussões relacionadas ao tópico do grupo</p>
                <p>• Compartilhe conhecimento e ajude outros membros</p>
                <p>• Não envie spam ou conteúdo inadequado</p>
                <p>• Participe ativamente das sessões de estudo</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>

      {/* Join Button */}
      <div className="p-6 border-t bg-background">
        <div className="max-w-2xl mx-auto">
          <Button 
            onClick={onJoinChat}
            className="w-full"
            size="lg"
            disabled={group.members >= group.maxMembers}
          >
            <MessageSquare className="h-4 w-4 mr-2" />
            {group.members >= group.maxMembers ? 'Grupo Lotado' : 'Entrar no Chat do Grupo'}
          </Button>
          
          {group.members >= group.maxMembers && (
            <p className="text-center text-sm text-muted-foreground mt-2">
              Este grupo atingiu o limite máximo de membros
            </p>
          )}
        </div>
      </div>
    </div>
  );
}