import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Switch } from './ui/switch';
import { Calendar, MapPin, Users, Clock, X, Plus } from 'lucide-react';

interface CreateGroupModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateGroup: (groupData: any) => void;
  currentUserId?: string;
}

export function CreateGroupModal({ open, onOpenChange, onCreateGroup, currentUserId }: CreateGroupModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    description: '',
    level: '',
    maxMembers: 10,
    topics: [] as string[],
    nextSession: '',
    sessionTime: '',
    isRemote: true,
    location: ''
  });

  const [newTopic, setNewTopic] = useState('');

  const subjects = [
    'Ciência da Computação',
    'Engenharia',
    'Matemática',
    'Física',
    'Química',
    'Design',
    'Administração',
    'Direito',
    'Medicina',
    'Psicologia',
    'Outro'
  ];

  const levels = [
    { value: 'Iniciante', label: 'Iniciante', description: 'Para quem está começando no assunto' },
    { value: 'Intermediário', label: 'Intermediário', description: 'Para quem já tem conhecimento básico' },
    { value: 'Avançado', label: 'Avançado', description: 'Para quem domina o assunto' }
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addTopic = () => {
    if (newTopic.trim() && !formData.topics.includes(newTopic.trim())) {
      setFormData(prev => ({
        ...prev,
        topics: [...prev.topics, newTopic.trim()]
      }));
      setNewTopic('');
    }
  };

  const removeTopic = (topicToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      topics: prev.topics.filter(topic => topic !== topicToRemove)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.subject || !formData.level || !formData.nextSession) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const groupData = {
      ...formData,
      id: Date.now().toString(),
      members: 1, // O criador é o primeiro membro
      createdAt: new Date().toISOString(),
      createdBy: currentUserId, // Quem criou o grupo
      admins: [currentUserId] // O criador é automaticamente admin
    };

    onCreateGroup(groupData);
    
    // Reset form
    setFormData({
      name: '',
      subject: '',
      description: '',
      level: '',
      maxMembers: 10,
      topics: [],
      nextSession: '',
      sessionTime: '',
      isRemote: true,
      location: ''
    });
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Criar Novo Grupo de Estudo
          </DialogTitle>
          <DialogDescription>
            Preencha as informações para criar seu grupo de estudo colaborativo
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Informações Básicas */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Informações Básicas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome do Grupo *</Label>
                <Input
                  id="name"
                  placeholder="Ex: Algoritmos para Iniciantes"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="subject">Matéria/Área *</Label>
                  <Select value={formData.subject} onValueChange={(value) => handleInputChange('subject', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a matéria" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map((subject) => (
                        <SelectItem key={subject} value={subject}>
                          {subject}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="maxMembers">Máximo de Membros</Label>
                  <Input
                    id="maxMembers"
                    type="number"
                    min="2"
                    max="50"
                    value={formData.maxMembers}
                    onChange={(e) => handleInputChange('maxMembers', parseInt(e.target.value) || 10)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  placeholder="Descreva o objetivo do grupo, metodologia de estudo, etc."
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Nível e Tópicos */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Nível e Tópicos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Label>Nível do Grupo *</Label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {levels.map((level) => (
                    <Card
                      key={level.value}
                      className={`cursor-pointer transition-colors ${
                        formData.level === level.value
                          ? 'border-primary bg-primary/5'
                          : 'hover:border-primary/50'
                      }`}
                      onClick={() => handleInputChange('level', level.value)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`w-3 h-3 rounded-full ${
                            level.value === 'Iniciante' ? 'bg-green-500' :
                            level.value === 'Intermediário' ? 'bg-yellow-500' : 'bg-red-500'
                          }`} />
                          <span className="font-medium">{level.label}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{level.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Tópicos de Estudo</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Digite um tópico"
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTopic())}
                  />
                  <Button type="button" onClick={addTopic} size="sm">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                {formData.topics.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.topics.map((topic, index) => (
                      <Badge key={index} variant="secondary" className="gap-1">
                        {topic}
                        <X 
                          className="h-3 w-3 cursor-pointer" 
                          onClick={() => removeTopic(topic)}
                        />
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Sessões e Local */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Primeira Sessão</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nextSession" className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Data da Primeira Sessão *
                  </Label>
                  <Input
                    id="nextSession"
                    type="date"
                    value={formData.nextSession}
                    onChange={(e) => handleInputChange('nextSession', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sessionTime" className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    Horário
                  </Label>
                  <Input
                    id="sessionTime"
                    type="time"
                    value={formData.sessionTime}
                    onChange={(e) => handleInputChange('sessionTime', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="remote"
                    checked={formData.isRemote}
                    onCheckedChange={(checked) => handleInputChange('isRemote', checked)}
                  />
                  <Label htmlFor="remote">Sessão remota/online</Label>
                </div>

                {!formData.isRemote && (
                  <div className="space-y-2">
                    <Label htmlFor="location" className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      Local do Encontro
                    </Label>
                    <Input
                      id="location"
                      placeholder="Ex: Biblioteca Central, Sala 205"
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Buttons */}
          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">
              Criar Grupo
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}