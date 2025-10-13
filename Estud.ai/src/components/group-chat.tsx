import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from './ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';
import { Textarea } from './ui/textarea';
import {
  Send,
  ArrowLeft,
  Users,
  MoreVertical,
  Crown,
  Shield,
  UserMinus,
  Settings,
  Paperclip,
  Image,
  Smile,
  Hash,
} from 'lucide-react';

interface Message {
  id: string;
  sender: {
    id: string;
    name: string;
    avatar?: string;
    role: 'admin' | 'moderator' | 'member';
  };
  content: string;
  type: 'text' | 'image' | 'file';
  timestamp: string;
  replyTo?: string;
}

interface GroupMember {
  id: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'moderator' | 'member';
  joinedAt: string;
  lastSeen?: string;
}

interface GroupChatProps {
  group: {
    id: string;
    name: string;
    subject: string;
    description?: string;
    memberCount: number;
  };
  currentUserId: string;
  onBack: () => void;
}

export function GroupChat({ group, currentUserId, onBack }: GroupChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: {
        id: 'admin1',
        name: 'Prof. Silva',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        role: 'admin'
      },
      content: 'Bem-vindos ao grupo de Algoritmos! 🎉 Vamos usar este espaço para tirar dúvidas e compartilhar conhecimento.',
      type: 'text',
      timestamp: '2024-09-24T08:00:00Z'
    },
    {
      id: '2',
      sender: {
        id: 'user2',
        name: 'Ana Santos',
        role: 'member'
      },
      content: 'Obrigada! Tenho uma dúvida sobre recursão, posso perguntar aqui?',
      type: 'text',
      timestamp: '2024-09-24T08:15:00Z'
    },
    {
      id: '3',
      sender: {
        id: 'mod1',
        name: 'Carlos Lima',
        role: 'moderator'
      },
      content: 'Claro Ana! Pode mandar sua dúvida que a gente ajuda 👍',
      type: 'text',
      timestamp: '2024-09-24T08:16:00Z'
    },
    {
      id: '4',
      sender: {
        id: 'user2',
        name: 'Ana Santos',
        role: 'member'
      },
      content: 'Estou com dificuldade para entender como funciona a recursão em árvores binárias. Alguém pode explicar com um exemplo prático?',
      type: 'text',
      timestamp: '2024-09-24T08:45:00Z'
    },
    {
      id: '5',
      sender: {
        id: 'admin1',
        name: 'Prof. Silva',
        role: 'admin'
      },
      content: 'Ótima pergunta, Ana! A recursão em árvores é fundamental. Vou explicar com um exemplo de busca:\n\n```\nfunção buscar(no, valor):\n  se no é nulo:\n    retorna falso\n  se no.valor == valor:\n    retorna verdadeiro\n  retorna buscar(no.esquerda, valor) OU buscar(no.direita, valor)\n```\n\nA recursão aqui funciona dividindo o problema: para buscar na árvore inteira, buscamos nas subárvores esquerda e direita.',
      type: 'text',
      timestamp: '2024-09-24T09:12:00Z'
    },
    {
      id: '6',
      sender: {
        id: 'user3',
        name: 'João Silva',
        role: 'member'
      },
      content: 'Muito bom! Isso esclareceu bastante. E para calcular a altura da árvore?',
      type: 'text',
      timestamp: '2024-09-24T09:18:00Z'
    }
  ]);

  const [members, setMembers] = useState<GroupMember[]>([
    {
      id: 'admin1',
      name: 'Prof. Silva',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      role: 'admin',
      joinedAt: '2024-09-20T10:00:00Z',
      lastSeen: '2024-09-24T09:30:00Z'
    },
    {
      id: 'mod1',
      name: 'Carlos Lima',
      role: 'moderator',
      joinedAt: '2024-09-21T14:00:00Z',
      lastSeen: '2024-09-24T09:25:00Z'
    },
    {
      id: 'user2',
      name: 'Ana Santos',
      role: 'member',
      joinedAt: '2024-09-22T16:00:00Z',
      lastSeen: '2024-09-24T09:20:00Z'
    },
    {
      id: 'user3',
      name: 'João Silva',
      role: 'member',
      joinedAt: '2024-09-23T11:00:00Z',
      lastSeen: '2024-09-24T08:45:00Z'
    },
    {
      id: currentUserId,
      name: 'Você',
      role: 'member',
      joinedAt: '2024-09-24T09:00:00Z',
      lastSeen: '2024-09-24T09:35:00Z'
    }
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [showMembers, setShowMembers] = useState(false);
  const [showRoleDialog, setShowRoleDialog] = useState(false);
  const [selectedMember, setSelectedMember] = useState<GroupMember | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [someoneTyping, setSomeoneTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentUser = members.find(m => m.id === currentUserId);
  const isAdmin = currentUser?.role === 'admin';
  const isModerator = currentUser?.role === 'moderator' || isAdmin;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      sender: {
        id: currentUserId,
        name: currentUser?.name || 'Você',
        role: currentUser?.role || 'member'
      },
      content: newMessage,
      type: 'text',
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
    inputRef.current?.focus();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewMessage(e.target.value);
    
    // Simular indicador de digitação
    if (!isTyping) {
      setIsTyping(true);
      setTimeout(() => setIsTyping(false), 3000);
    }
  };

  // Simular alguém digitando ocasionalmente
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        setSomeoneTyping(true);
        setTimeout(() => setSomeoneTyping(false), 2000);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit'
    });
  };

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

  const removeUser = (userId: string) => {
    if (!isAdmin) return;
    setMembers(prev => prev.filter(m => m.id !== userId));
    // Também remover mensagens do usuário se necessário
  };

  const changeUserRole = (userId: string, newRole: 'admin' | 'moderator' | 'member') => {
    if (!isAdmin) return;
    setMembers(prev => prev.map(m => 
      m.id === userId ? { ...m, role: newRole } : m
    ));
    setShowRoleDialog(false);
    setSelectedMember(null);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b bg-background/95 backdrop-blur">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        
        <div className="flex items-center gap-3 flex-1">
          <div className="p-2 bg-primary/10 rounded-full">
            <Hash className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold">{group.name}</h2>
            <p className="text-sm text-muted-foreground">
              {members.length} membros • 3 online • {group.subject}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowMembers(true)}
          >
            <Users className="h-4 w-4" />
          </Button>
          
          {isAdmin && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Settings className="h-4 w-4 mr-2" />
                  Configurações do Grupo
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setShowMembers(true)}>
                  <Users className="h-4 w-4 mr-2" />
                  Gerenciar Membros
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message, index) => {
            const showDate = index === 0 || 
              formatDate(messages[index - 1].timestamp) !== formatDate(message.timestamp);
            
            return (
              <div key={message.id}>
                {showDate && (
                  <div className="flex justify-center my-4">
                    <Badge variant="secondary" className="text-xs">
                      {formatDate(message.timestamp)}
                    </Badge>
                  </div>
                )}
                
                <div className={`flex gap-3 ${
                  message.sender.id === currentUserId ? 'flex-row-reverse' : ''
                }`}>
                  <Avatar className="h-8 w-8 mt-1">
                    <AvatarImage src={message.sender.avatar} />
                    <AvatarFallback className="text-xs">
                      {message.sender.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className={`flex-1 max-w-[70%] ${
                    message.sender.id === currentUserId ? 'items-end' : ''
                  }`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">
                        {message.sender.id === currentUserId ? 'Você' : message.sender.name}
                      </span>
                      {getRoleIcon(message.sender.role)}
                      <span className="text-xs text-muted-foreground">
                        {formatTime(message.timestamp)}
                      </span>
                    </div>
                    
                    <div className={`rounded-lg p-3 max-w-full ${
                      message.sender.id === currentUserId
                        ? 'bg-primary text-primary-foreground ml-auto'
                        : 'bg-muted'
                    }`}>
                      <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          
          {/* Typing indicator */}
          {someoneTyping && (
            <div className="flex gap-3">
              <Avatar className="h-8 w-8 mt-1">
                <AvatarFallback className="text-xs">CS</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="bg-muted rounded-lg p-3 w-fit">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Carlos está digitando...</p>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t bg-background">
        <div className="flex items-end gap-2">
          <Button variant="ghost" size="sm">
            <Paperclip className="h-4 w-4" />
          </Button>
          
          <div className="flex-1 relative">
            <Input
              ref={inputRef}
              value={newMessage}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              placeholder="Digite sua mensagem..."
              className="pr-20"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <Smile className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <Button 
            onClick={sendMessage}
            disabled={!newMessage.trim()}
            size="sm"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Members Dialog */}
      <Dialog open={showMembers} onOpenChange={setShowMembers}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Membros do Grupo</DialogTitle>
            <DialogDescription>
              {members.length} membros no total
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="max-h-96">
            <div className="space-y-2">
              {members.map((member) => (
                <div key={member.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">
                        {member.id === currentUserId ? 'Você' : member.name}
                      </span>
                      {getRoleIcon(member.role)}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {getRoleLabel(member.role)}
                    </p>
                  </div>
                  
                  {isAdmin && member.id !== currentUserId && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem 
                          onClick={() => {
                            setSelectedMember(member);
                            setShowRoleDialog(true);
                          }}
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Alterar Cargo
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          onClick={() => removeUser(member.id)}
                          className="text-destructive"
                        >
                          <UserMinus className="h-4 w-4 mr-2" />
                          Remover do Grupo
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Role Change Dialog */}
      <Dialog open={showRoleDialog} onOpenChange={setShowRoleDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Alterar Cargo</DialogTitle>
            <DialogDescription>
              Alterar cargo de {selectedMember?.name}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => changeUserRole(selectedMember?.id || '', 'admin')}
            >
              <Crown className="h-4 w-4 mr-2 text-yellow-500" />
              Administrador
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => changeUserRole(selectedMember?.id || '', 'moderator')}
            >
              <Shield className="h-4 w-4 mr-2 text-blue-500" />
              Moderador
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => changeUserRole(selectedMember?.id || '', 'member')}
            >
              <Users className="h-4 w-4 mr-2" />
              Membro
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}