import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { useMobile } from './ui/use-mobile';
import { Heart, MessageCircle, Share2, BookOpen, Users, Trophy, Calendar, MapPin, Camera, Send, MoreHorizontal, Bookmark, Plus, Image, Video, Smile, User, UserPlus, UserCheck, MessageSquare, Copy, Link, Share } from 'lucide-react';

interface Comment {
  id: string;
  author: {
    name: string;
    username: string;
    avatar: string;
  };
  content: string;
  timestamp: string;
  likes: number;
  liked: boolean;
}

interface Post {
  id: string;
  author: {
    id: string;
    name: string;
    username: string;
    avatar: string;
    course: string;
    semester: string;
  };
  content: string;
  type: 'text' | 'achievement' | 'question' | 'study_group' | 'resource';
  timestamp: string;
  likes: number;
  comments: Comment[];
  shares: number;
  liked: boolean;
  bookmarked: boolean;
  following?: boolean;
  tags?: string[];
  attachment?: {
    type: 'image' | 'document' | 'link';
    url: string;
    title?: string;
  };
  metadata?: {
    achievement?: string;
    groupName?: string;
    location?: string;
    subject?: string;
  };
}

export function SocialTimeline() {
  const isMobile = useMobile();
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      author: {
        id: 'ana_silva_id',
        name: 'Ana Silva',
        username: 'ana_silva',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
        course: 'Ciência da Computação',
        semester: '6º semestre'
      },
      content: 'Acabei de finalizar meu projeto de Machine Learning! 🎉 Consegui uma precisão de 94% no modelo de classificação de imagens. Obrigada ao grupo de estudos pela ajuda!',
      type: 'achievement',
      timestamp: '2024-09-15T10:30:00Z',
      likes: 42,
      comments: [
        {
          id: 'c1',
          author: {
            name: 'Pedro Santos',
            username: 'pedro_math',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
          },
          content: 'Parabéns Ana! Que resultado incrível! 🎉',
          timestamp: '2024-09-15T10:45:00Z',
          likes: 3,
          liked: false
        },
        {
          id: 'c2',
          author: {
            name: 'Mariana Costa',
            username: 'mari_design',
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face'
          },
          content: 'Pode compartilhar o código? Estou estudando ML também!',
          timestamp: '2024-09-15T11:00:00Z',
          likes: 1,
          liked: true
        }
      ],
      shares: 3,
      liked: false,
      bookmarked: true,
      following: false,
      tags: ['MachineLearning', 'IA', 'Projeto'],
      metadata: {
        achievement: 'Projeto de ML Concluído'
      }
    },
    {
      id: '2',
      author: {
        id: 'carlos_dev_id',
        name: 'Carlos Mendes',
        username: 'carlos_dev',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
        course: 'Engenharia de Software',
        semester: '4º semestre'
      },
      content: 'Alguém pode me ajudar com estruturas de dados? Estou tendo dificuldades com árvores AVL. Preciso entregar o trabalho até sexta-feira!',
      type: 'question',
      timestamp: '2024-09-15T09:15:00Z',
      likes: 12,
      comments: [
        {
          id: 'c3',
          author: {
            name: 'Ana Silva',
            username: 'ana_silva',
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face'
          },
          content: 'Posso te ajudar! Tive essa matéria semestre passado.',
          timestamp: '2024-09-15T09:30:00Z',
          likes: 5,
          liked: false
        }
      ],
      shares: 2,
      liked: true,
      bookmarked: false,
      following: true,
      tags: ['EstruturasDados', 'Árvores', 'Ajuda'],
      metadata: {
        subject: 'Estruturas de Dados'
      }
    },
    {
      id: '3',
      author: {
        id: 'mari_design_id',
        name: 'Mariana Costa',
        username: 'mari_design',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
        course: 'Design Gráfico',
        semester: '3º semestre'
      },
      content: 'Formando grupo de estudos para UX/UI Design! 🎨 Vamos nos reunir toda terça-feira às 19h na biblioteca. Interessados, comentem aqui!',
      type: 'study_group',
      timestamp: '2024-09-15T08:45:00Z',
      likes: 28,
      comments: [
        {
          id: 'c4',
          author: {
            name: 'Julia Oliveira',
            username: 'ju_bio',
            avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop&crop=face'
          },
          content: 'Tenho interesse! Posso participar?',
          timestamp: '2024-09-15T09:00:00Z',
          likes: 2,
          liked: false
        }
      ],
      shares: 7,
      liked: false,
      bookmarked: false,
      following: false,
      tags: ['UXDesign', 'UIDesign', 'GrupoDeEstudo'],
      metadata: {
        groupName: 'UX/UI Design',
        location: 'Biblioteca Central'
      }
    },
    {
      id: '4',
      author: {
        id: 'pedro_math_id',
        name: 'Pedro Santos',
        username: 'pedro_math',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
        course: 'Matemática',
        semester: '5º semestre'
      },
      content: 'Compartilhando um material excelente sobre Cálculo III que encontrei! 📚 Tem exercícios resolvidos e explicações bem didáticas.',
      type: 'resource',
      timestamp: '2024-09-15T07:20:00Z',
      likes: 35,
      comments: [],
      shares: 18,
      liked: true,
      bookmarked: true,
      following: true,
      tags: ['CalculoIII', 'Matemática', 'Material'],
      attachment: {
        type: 'document',
        url: '#',
        title: 'Guia Completo - Cálculo III.pdf'
      }
    },
    {
      id: '5',
      author: {
        id: 'ju_bio_id',
        name: 'Julia Oliveira',
        username: 'ju_bio',
        avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop&crop=face',
        course: 'Biologia',
        semester: '2º semestre'
      },
      content: 'Primeira semana de estágio no laboratório e já estou apaixonada! 🔬 A pesquisa em biotecnologia é incrível. Cada dia é uma nova descoberta!',
      type: 'text',
      timestamp: '2024-09-14T16:30:00Z',
      likes: 18,
      comments: [],
      shares: 1,
      liked: false,
      bookmarked: false,
      following: false,
      tags: ['Estágio', 'Biotecnologia', 'Laboratório']
    }
  ]);

  const [newPost, setNewPost] = useState({
    content: '',
    type: 'text' as Post['type'],
    tags: ''
  });

  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [showCommentsFor, setShowCommentsFor] = useState<string | null>(null);
  const [newComment, setNewComment] = useState('');
  const [showShareModal, setShowShareModal] = useState<string | null>(null);

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - postTime.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d`;
    }
  };

  const getPostIcon = (type: Post['type']) => {
    switch (type) {
      case 'achievement':
        return <Trophy className="h-4 w-4" />;
      case 'question':
        return <MessageCircle className="h-4 w-4" />;
      case 'study_group':
        return <Users className="h-4 w-4" />;
      case 'resource':
        return <BookOpen className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getPostTypeColor = (type: Post['type']) => {
    switch (type) {
      case 'achievement':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'question':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'study_group':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'resource':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            liked: !post.liked, 
            likes: post.liked ? post.likes - 1 : post.likes + 1 
          }
        : post
    ));
  };

  const handleBookmark = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, bookmarked: !post.bookmarked }
        : post
    ));
  };

  const handleFollow = (userId: string) => {
    setPosts(posts.map(post => 
      post.author.id === userId 
        ? { ...post, following: !post.following }
        : post
    ));
  };

  const handleComment = (postId: string) => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      author: {
        name: 'Você',
        username: 'user',
        avatar: 'VC'
      },
      content: newComment,
      timestamp: new Date().toISOString(),
      likes: 0,
      liked: false
    };

    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, comments: [...post.comments, comment] }
        : post
    ));

    setNewComment('');
  };

  const handleLikeComment = (postId: string, commentId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? {
            ...post,
            comments: post.comments.map(comment =>
              comment.id === commentId
                ? {
                    ...comment,
                    liked: !comment.liked,
                    likes: comment.liked ? comment.likes - 1 : comment.likes + 1
                  }
                : comment
            )
          }
        : post
    ));
  };

  const handleShare = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, shares: post.shares + 1 }
        : post
    ));
    setShowShareModal(null);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleCreatePost = () => {
    if (!newPost.content.trim()) return;

    const post: Post = {
      id: Date.now().toString(),
      author: {
        name: 'Você',
        username: 'user',
        avatar: 'VC',
        course: 'Seu Curso',
        semester: 'Seu Semestre'
      },
      content: newPost.content,
      type: newPost.type,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: 0,
      shares: 0,
      liked: false,
      bookmarked: false,
      tags: newPost.tags ? newPost.tags.split(',').map(tag => tag.trim()) : []
    };

    setPosts([post, ...posts]);
    setNewPost({ content: '', type: 'text', tags: '' });
    setIsCreatePostOpen(false);
  };

  return (
    <div className={`${isMobile ? 'space-y-4' : 'max-w-2xl mx-auto space-y-6'}`}>
      {/* Create Post Section - Hidden on mobile, FAB used instead */}
      {!isMobile && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src="https://images.unsplash.com/photo-1701967341617-14499d8bf8c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc3R1ZHlpbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1ODQ3OTc1NHww&ixlib=rb-4.1.0&q=80&w=1080" />
                <AvatarFallback>VC</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <Dialog open={isCreatePostOpen} onOpenChange={setIsCreatePostOpen}>
                  <DialogTrigger asChild>
                    <div 
                      className="w-full p-3 bg-muted rounded-full cursor-pointer hover:bg-muted/80 transition-colors"
                      data-create-post
                    >
                      <p className="text-muted-foreground">No que você está pensando?</p>
                    </div>
                  </DialogTrigger>
                <DialogContent className="max-w-lg">
                  <DialogHeader>
                    <DialogTitle>Criar Novo Post</DialogTitle>
                    <DialogDescription>
                      Compartilhe suas experiências, dúvidas ou conquistas com a comunidade
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src="https://images.unsplash.com/photo-1701967341617-14499d8bf8c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc3R1ZHlpbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1ODQ3OTc1NHww&ixlib=rb-4.1.0&q=80&w=1080" />
                        <AvatarFallback>VC</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <Textarea
                          placeholder="No que você está pensando?"
                          value={newPost.content}
                          onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                          rows={3}
                          className="border-none resize-none text-lg placeholder:text-muted-foreground focus-visible:ring-0"
                        />
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="post-type">Tipo de Post</Label>
                        <Select value={newPost.type} onValueChange={(value: Post['type']) => setNewPost({ ...newPost, type: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="text">Post Geral</SelectItem>
                            <SelectItem value="question">Pergunta/Dúvida</SelectItem>
                            <SelectItem value="achievement">Conquista</SelectItem>
                            <SelectItem value="study_group">Grupo de Estudo</SelectItem>
                            <SelectItem value="resource">Compartilhar Recurso</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="tags">Tags (separadas por vírgula)</Label>
                        <Input
                          id="tags"
                          placeholder="Ex: JavaScript, React, WebDev"
                          value={newPost.tags}
                          onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Button variant="ghost" size="sm">
                            <Image className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Video className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Smile className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" onClick={() => setIsCreatePostOpen(false)}>
                            Cancelar
                          </Button>
                          <Button onClick={handleCreatePost} disabled={!newPost.content.trim()}>
                            Publicar
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            
            <Separator className="my-3" />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                  <Image className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                  <Video className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                  <Smile className="h-5 w-5" />
                </Button>
              </div>
              <Button onClick={() => setIsCreatePostOpen(true)} className="rounded-full px-6">
                Publicar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Mobile Create Post Dialog Trigger (Hidden) */}
      {isMobile && (
        <Dialog open={isCreatePostOpen} onOpenChange={setIsCreatePostOpen}>
          <DialogTrigger asChild>
            <button data-create-post className="hidden">Create Post</button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Criar Novo Post</DialogTitle>
              <DialogDescription>
                Compartilhe suas experiências, dúvidas ou conquistas com a comunidade
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="https://images.unsplash.com/photo-1701967341617-14499d8bf8c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc3R1ZHlpbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1ODQ3OTc1NHww&ixlib=rb-4.1.0&q=80&w=1080" />
                  <AvatarFallback>VC</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <Textarea
                    placeholder="No que você está pensando?"
                    value={newPost.content}
                    onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                    rows={3}
                    className="border-none resize-none text-lg placeholder:text-muted-foreground focus-visible:ring-0"
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="post-type">Tipo de Post</Label>
                  <Select value={newPost.type} onValueChange={(value: Post['type']) => setNewPost({ ...newPost, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="text">Post Geral</SelectItem>
                      <SelectItem value="question">Pergunta/Dúvida</SelectItem>
                      <SelectItem value="achievement">Conquista</SelectItem>
                      <SelectItem value="study_group">Grupo de Estudo</SelectItem>
                      <SelectItem value="resource">Compartilhar Recurso</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tags">Tags (separadas por vírgula)</Label>
                  <Input
                    id="tags"
                    placeholder="Ex: JavaScript, React, WebDev"
                    value={newPost.tags}
                    onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Button variant="ghost" size="sm">
                      <Image className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Smile className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setIsCreatePostOpen(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={handleCreatePost} disabled={!newPost.content.trim()}>
                      Publicar
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Timeline */}
      <div className={`${isMobile ? 'space-y-3' : 'space-y-4'}`}>
        {posts.map((post) => (
          <Card key={post.id} className={`${isMobile ? 'border-0 shadow-none bg-card' : 'border-0 shadow-sm hover:shadow-md'} transition-shadow`}>
            <CardContent className="p-0">
              <div className={`${isMobile ? 'p-3' : 'p-4'}`}>
                <div className="flex items-start gap-3">
                  <Avatar className={`${isMobile ? 'h-8 w-8' : 'h-10 w-10'}`}>
                    <AvatarImage src={post.author.avatar} />
                    <AvatarFallback>{post.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`font-semibold ${isMobile ? 'text-sm' : ''}`}>{post.author.name}</span>
                          <span className="text-xs text-muted-foreground">@{post.author.username}</span>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs text-muted-foreground">{formatTimeAgo(post.timestamp)}</span>
                        </div>
                        <div className="flex items-center gap-1 mt-1 flex-wrap">
                          <Badge variant="outline" className="text-xs">
                            {post.author.course}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {post.author.semester}
                          </Badge>
                          {post.type !== 'text' && (
                            <Badge className={`text-xs ${getPostTypeColor(post.type)}`}>
                              {getPostIcon(post.type)}
                              <span className="ml-1 capitalize">{post.type.replace('_', ' ')}</span>
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button 
                          variant={post.following ? "default" : "outline"} 
                          size="sm"
                          onClick={() => handleFollow(post.author.id)}
                          className={`${isMobile ? 'text-xs px-2' : 'text-sm'}`}
                        >
                          {post.following ? (
                            <>
                              <UserCheck className="h-3 w-3 mr-1" />
                              Seguindo
                            </>
                          ) : (
                            <>
                              <UserPlus className="h-3 w-3 mr-1" />
                              Seguir
                            </>
                          )}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className={`${isMobile ? 'px-3 pb-2' : 'px-4 pb-3'}`}>
                {/* Content */}
                <p className={`leading-relaxed mb-3 ${isMobile ? 'text-sm' : ''}`}>{post.content}</p>
                
                {/* Metadata */}
                {post.metadata && (
                  <div className="space-y-2 mb-3">
                    {post.metadata.achievement && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 p-2 rounded-lg">
                        <Trophy className="h-4 w-4" />
                        <span>Conquista: {post.metadata.achievement}</span>
                      </div>
                    )}
                    {post.metadata.groupName && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 p-2 rounded-lg">
                        <Users className="h-4 w-4" />
                        <span>Grupo: {post.metadata.groupName}</span>
                        {post.metadata.location && (
                          <>
                            <MapPin className="h-4 w-4" />
                            <span>{post.metadata.location}</span>
                          </>
                        )}
                      </div>
                    )}
                    {post.metadata.subject && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/50 p-2 rounded-lg">
                        <BookOpen className="h-4 w-4" />
                        <span>Matéria: {post.metadata.subject}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Attachment */}
                {post.attachment && (
                  <div className="border rounded-lg p-3 mb-3 bg-muted/30">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <BookOpen className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{post.attachment.title}</p>
                        <p className="text-sm text-muted-foreground">Documento PDF</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Baixar
                      </Button>
                    </div>
                  </div>
                )}
                
                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {post.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs hover:bg-primary/10 cursor-pointer">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              
              <Separator />
              
              {/* Actions */}
              <div className={`${isMobile ? 'px-3 py-2' : 'px-4 py-3'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0">
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`gap-1 hover:bg-red-50 hover:text-red-500 ${post.liked ? 'text-red-500' : 'text-muted-foreground'} ${isMobile ? 'px-2' : ''}`}
                      onClick={() => handleLike(post.id)}
                    >
                      <Heart className={`${isMobile ? 'h-4 w-4' : 'h-5 w-5'} ${post.liked ? 'fill-current' : ''}`} />
                      <span className="text-sm">{post.likes}</span>
                    </Button>
                    
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className={`gap-1 text-muted-foreground hover:bg-blue-50 hover:text-blue-500 ${isMobile ? 'px-2' : ''}`}
                      onClick={() => setShowCommentsFor(showCommentsFor === post.id ? null : post.id)}
                    >
                      <MessageCircle className={`${isMobile ? 'h-4 w-4' : 'h-5 w-5'}`} />
                      <span className="text-sm">{post.comments.length}</span>
                    </Button>
                    
                    <Dialog open={showShareModal === post.id} onOpenChange={(open) => setShowShareModal(open ? post.id : null)}>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm" className={`gap-1 text-muted-foreground hover:bg-green-50 hover:text-green-500 ${isMobile ? 'px-2' : ''}`}>
                          <Share2 className={`${isMobile ? 'h-4 w-4' : 'h-5 w-5'}`} />
                          <span className="text-sm">{post.shares}</span>
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Compartilhar Post</DialogTitle>
                          <DialogDescription>
                            Compartilhe este post com seus amigos
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-3">
                            <Button 
                              variant="outline" 
                              className="justify-start gap-2"
                              onClick={() => copyToClipboard(`https://estud.ai/post/${post.id}`)}
                            >
                              <Copy className="h-4 w-4" />
                              Copiar Link
                            </Button>
                            <Button 
                              variant="outline" 
                              className="justify-start gap-2"
                              onClick={() => handleShare(post.id)}
                            >
                              <MessageSquare className="h-4 w-4" />
                              Mensagem
                            </Button>
                            <Button 
                              variant="outline" 
                              className="justify-start gap-2"
                              onClick={() => handleShare(post.id)}
                            >
                              <Share className="h-4 w-4" />
                              WhatsApp
                            </Button>
                            <Button 
                              variant="outline" 
                              className="justify-start gap-2"
                              onClick={() => handleShare(post.id)}
                            >
                              <Share className="h-4 w-4" />
                              Twitter
                            </Button>
                          </div>
                          <Separator />
                          <div className="flex items-center gap-2">
                            <Input 
                              readOnly 
                              value={`https://estud.ai/post/${post.id}`} 
                              className="flex-1"
                            />
                            <Button 
                              size="sm"
                              onClick={() => copyToClipboard(`https://estud.ai/post/${post.id}`)}
                            >
                              Copiar
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`hover:bg-yellow-50 hover:text-yellow-600 ${post.bookmarked ? 'text-yellow-600' : 'text-muted-foreground'} ${isMobile ? 'px-2' : ''}`}
                    onClick={() => handleBookmark(post.id)}
                  >
                    <Bookmark className={`${isMobile ? 'h-4 w-4' : 'h-5 w-5'} ${post.bookmarked ? 'fill-current' : ''}`} />
                  </Button>
                </div>
                
                {/* Comments Section */}
                {showCommentsFor === post.id && (
                  <>
                    <Separator />
                    <div className={`${isMobile ? 'px-3 py-2' : 'px-4 py-3'} space-y-3`}>
                      {/* Existing Comments */}
                      {post.comments.map((comment) => (
                        <div key={comment.id} className="flex items-start gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={comment.author.avatar} />
                            <AvatarFallback className="text-xs">
                              {comment.author.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 bg-muted/50 rounded-lg p-2">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-medium">{comment.author.name}</span>
                              <span className="text-xs text-muted-foreground">
                                {formatTimeAgo(comment.timestamp)}
                              </span>
                            </div>
                            <p className="text-sm">{comment.content}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className={`h-6 px-1 text-xs ${comment.liked ? 'text-red-500' : 'text-muted-foreground'}`}
                                onClick={() => handleLikeComment(post.id, comment.id)}
                              >
                                <Heart className={`h-3 w-3 mr-1 ${comment.liked ? 'fill-current' : ''}`} />
                                {comment.likes > 0 && comment.likes}
                              </Button>
                              <Button variant="ghost" size="sm" className="h-6 px-1 text-xs text-muted-foreground">
                                Responder
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {/* Add Comment */}
                      <div className="flex items-start gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src="https://images.unsplash.com/photo-1701967341617-14499d8bf8c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc3R1ZHlpbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1ODQ3OTc1NHww&ixlib=rb-4.1.0&q=80&w=1080" />
                          <AvatarFallback className="text-xs">VC</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 flex gap-2">
                          <Input
                            placeholder="Escreva um comentário..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleComment(post.id)}
                            className="flex-1"
                          />
                          <Button 
                            size="sm"
                            onClick={() => handleComment(post.id)}
                            disabled={!newComment.trim()}
                          >
                            <Send className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}