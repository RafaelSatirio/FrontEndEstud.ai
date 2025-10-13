import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { CreateGroupModal } from './create-group-modal';
import { GroupChat } from './group-chat';
import { GroupDetails } from './group-details';
import { Users, Calendar, MessageSquare, Plus } from 'lucide-react';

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

interface StudyGroupsProps {
  currentUserId?: string;
}

export function StudyGroups({ currentUserId = "current-user-id" }: StudyGroupsProps) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<StudyGroup | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [studyGroups, setStudyGroups] = useState<StudyGroup[]>([
    {
      id: '1',
      name: 'Algoritmos para Iniciantes',
      subject: 'Ciência da Computação',
      members: 8,
      maxMembers: 12,
      nextSession: '2024-09-16 14:00',
      level: 'Iniciante',
      topics: ['Estruturas de Dados', 'Complexidade', 'Recursão']
    },
    {
      id: '2',
      name: 'Matemática Aplicada',
      subject: 'Engenharia',
      members: 6,
      maxMembers: 10,
      nextSession: '2024-09-17 16:00',
      level: 'Intermediário',
      topics: ['Cálculo', 'Álgebra Linear', 'Estatística']
    },
    {
      id: '3',
      name: 'Preparação TCC',
      subject: 'Metodologia',
      members: 4,
      maxMembers: 8,
      nextSession: '2024-09-18 19:00',
      level: 'Avançado',
      topics: ['Pesquisa', 'Redação Acadêmica', 'Apresentação']
    },
    {
      id: '4',
      name: 'Design Thinking',
      subject: 'Design',
      members: 10,
      maxMembers: 15,
      nextSession: '2024-09-19 18:00',
      level: 'Iniciante',
      topics: ['Prototipagem', 'UX/UI', 'Ideação']
    }
  ]);

  const stats = {
    activeGroups: studyGroups.length,
    totalParticipants: studyGroups.reduce((total, group) => total + group.members, 0),
    participationRate: 68
  };

  const handleCreateGroup = (groupData: any) => {
    const newGroup: StudyGroup = {
      id: groupData.id,
      name: groupData.name,
      subject: groupData.subject,
      members: 1,
      maxMembers: groupData.maxMembers,
      nextSession: groupData.nextSession,
      level: groupData.level,
      topics: groupData.topics,
      description: groupData.description,
      isRemote: groupData.isRemote,
      location: groupData.location
    };

    setStudyGroups(prev => [newGroup, ...prev]);
  };

  const handleJoinGroup = (group: StudyGroup) => {
    // Simular entrada no grupo
    setStudyGroups(prev => prev.map(g => 
      g.id === group.id ? { ...g, members: g.members + 1 } : g
    ));
    // Navegar para o chat do grupo
    setSelectedGroup(group);
    setShowChat(true);
  };

  const handleViewDetails = (group: StudyGroup) => {
    setSelectedGroup(group);
    setShowChat(false);
  };

  const handleBackToGroups = () => {
    setSelectedGroup(null);
    setShowChat(false);
  };

  const handleJoinChat = () => {
    setShowChat(true);
  };

  // Se um grupo está selecionado e showChat é true, mostrar o chat
  if (selectedGroup && showChat) {
    return (
      <GroupChat
        group={{
          id: selectedGroup.id,
          name: selectedGroup.name,
          subject: selectedGroup.subject,
          description: selectedGroup.description,
          memberCount: selectedGroup.members
        }}
        currentUserId={currentUserId}
        onBack={handleBackToGroups}
      />
    );
  }

  // Se um grupo está selecionado mas showChat é false, mostrar detalhes
  if (selectedGroup && !showChat) {
    return (
      <GroupDetails
        group={selectedGroup}
        onBack={handleBackToGroups}
        onJoinChat={handleJoinChat}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">{stats.activeGroups}</h3>
                <p className="text-sm text-muted-foreground">Grupos Ativos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">{stats.totalParticipants}</h3>
                <p className="text-sm text-muted-foreground">Participantes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">{stats.participationRate}%</h3>
                <p className="text-sm text-muted-foreground">Taxa de Participação</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl">Grupos de Estudo Disponíveis</h2>
          <p className="text-muted-foreground">Encontre seu grupo ideal para estudar colaborativamente</p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Criar Grupo
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {studyGroups.map((group) => (
          <Card key={group.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{group.name}</CardTitle>
                  <CardDescription>{group.subject}</CardDescription>
                </div>
                <Badge variant={group.level === 'Iniciante' ? 'secondary' : group.level === 'Intermediário' ? 'default' : 'destructive'}>
                  {group.level}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {group.members}/{group.maxMembers} membros
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {new Date(group.nextSession).toLocaleDateString('pt-BR')}
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {group.topics.map((topic, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {topic}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[...Array(Math.min(5, group.members))].map((_, i) => (
                    <Avatar key={i} className="w-6 h-6 border-2 border-background">
                      <AvatarFallback className="text-xs">U{i + 1}</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
                {group.members > 5 && (
                  <span className="text-xs text-muted-foreground">+{group.members - 5} mais</span>
                )}
              </div>

              <div className="flex gap-2">
                <Button 
                  className="flex-1" 
                  size="sm"
                  onClick={() => handleJoinGroup(group)}
                  disabled={group.members >= group.maxMembers}
                >
                  {group.members >= group.maxMembers ? 'Grupo Cheio' : 'Participar'}
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleViewDetails(group)}
                >
                  Ver Detalhes
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <CreateGroupModal
        open={isCreateModalOpen}
        onOpenChange={setIsCreateModalOpen}
        onCreateGroup={handleCreateGroup}
        currentUserId={currentUserId}
      />
    </div>
  );
}